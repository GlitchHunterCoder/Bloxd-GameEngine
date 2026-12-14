// Compile fns
/* @__NO_SIDE_EFFECTS__ */
function Pure(fn) {
    return fn()
}

let BGE = function(){
    BGE.FS.INIT()
}

BGE.FS = {
    "index.js"({require}){
        require("override/index")
        require("polyfill/index")
        require("async/index")
        require("runtime/index")
    },
    "async":{
        "index"({require}){
            globalThis.GeneratorFunction = function*(){}.constructor
            globalThis.Generator = function*(){}().constructor

            globalThis.TS = new (class TaskScheduler {
                tasks = {
                    0: {
                        data: null,
                        next: 0, 
                        prev: 0 
                    }
                }
                cursor = 0
                nextId = 1

                #run(gen, ...params){
                    if(typeof gen === "function"){gen = gen(...params)}
                    if(gen.constructor !== Generator){gen = function*(A){return A}(gen)}
                    return gen
                }

                add(gen, ...params) {
                    gen = this.#run(gen, ...params)
                    let id = this.nextId++
                    let next = this.tasks[this.cursor].next
                    this.tasks[id] = {
                        data: gen,
                        next: next,
                        prev: this.cursor
                    }
                    this.tasks[this.cursor].next = id
                    this.tasks[next].prev = id
                    return id
                }

                del(id) {
                    if (id === 0) return false
                    let task = this.tasks[id]
                    if (!task) return false
                    this.tasks[task.prev].next = task.next
                    this.tasks[task.next].prev = task.prev
                    if (this.cursor === id) this.cursor = task.prev
                    delete this.tasks[id]
                    return true
                }

                tick() {
                    while(1){
                        let id = this.tasks[this.cursor].next
                        this.cursor = id
                        if (id === 0) return
                        let task = this.tasks[id]
                        let result = task.data.next()
                        if (result.done) this.del(id)
                    }
                }
            })

            require("./promise")
            require("./timing")
        },
        "promise"(){
            globalThis.queueMicrotask=(()=>{
                let tasks = []
                
                TS.add(function*(){
                    while(1){
                        tasks.map(e=>e())
                        tasks = []
                        yield
                    }
                }())

                return (callback)=>tasks.push(callback)
            })();

            globalThis.Promise = class {
                #state = void 0
                #value = void 0
                #handlers = []
                #done = false

                constructor(callback){
                    /**
                     * void  = Suspended
                     * true  = fufilled
                     * false = rejected
                     */

                    let scheduled = false;

                    let schedule = () => {
                        if (scheduled) return;
                        scheduled = true;

                        TS.add(() => {
                            scheduled = false;
                            runHandler();
                        });
                    };

                    let runHandler =()=> {
                        let handlers = this.#handlers.splice(0);

                        handlers.map(h=>{
                            let onRes = typeof h.onRes === "function"
                                ? h.onRes
                                : v => v;

                            let onRej = typeof h.onRej === "function"
                                ? h.onRej
                                : e => { throw e };

                            try {
                                let result = this.#state
                                    ? onRes(this.#value)
                                    : onRej(this.#value);

                                h.res(result);
                            } catch (e) {
                                h.rej(e);
                            }
                        })
                    }

                    let settle = (state, value) => {
                        if (this.#state !== void 0) return;

                        this.#state = state;
                        this.#value = value;
                        schedule();
                    };

                    let resolveValue = value => {
                        if (value === this) {return settle(false, new TypeError("Promise cannot resolve itself"));}
                        if (value instanceof Promise) {return void value.then(resolveValue, reason => settle(false, reason))}

                        settle(true, value);
                    };

                    let resolve = value => {
                        if (this.#done) return;
                        this.#done = true;
                        resolveValue(value);
                    };

                    let reject = reason => {
                        if (this.#done) return;
                        this.#done = true;
                        settle(false, reason);
                    };

                    try { callback(resolve, reject) }
                    catch (e) { reject(e) }

                    this.then=(onRes=(v=>v), onRej=(e=>{throw e}))=>{
                        return new Promise((res, rej)=>{ 
                            this.#handlers.push({
                                res, rej,
                                onRes, onRej
                            })
                            if(this.#state !== void 0){ schedule() }
                        })
                    }
                }
                catch(onRej){
                    return this.then(void 0, onRej)
                }
                finally(onFin) {
                    return this.then(
                        value => Promise.resolve(onFin?.()).then(() => value),
                        reason => Promise.resolve(onFin?.()).then(() => {throw reason})
                    );
                }

                static resolve(v){ return v instanceof Promise ? v : new Promise((r, _) => r(v)) }
                static reject(v) { return new Promise((_, r) => r(v)) }
                static all(promises){
                    return new Promise((res, rej)=>{
                        let results = []
                        let pending = promises.length
                        if (!pending) { return res(results) }
                        promises.map((p,i)=>{
                            Promise.resolve(p).then(v=>{ results[i] = v; if(--pending === 0){ res(results) } }, rej)
                        })
                    })
                }
                static any(promises){
                    return new Promise((res, rej)=>{
                        let results = []
                        let pending = promises.length
                        if (!pending) { return rej(new AggregateError(results)) }
                        promises.map((p,i)=>{
                            Promise.resolve(p).then(res, v=>{ results[i] = v; if(--pending === 0){ rej(new AggregateError(results)) } })
                        })
                    })
                }
                static allKeyed(obj){
                    return new Promise((res, rej)=>{
                        let results = {}
                        let keys = Object.keys(obj)
                        let pending = keys.length
                        if (!pending) { return res(results) }
                        keys.map((key)=>{
                            Promise.resolve(obj[key]).then(v=>{ results[key] = v; if(--pending === 0){ res(results) } }, rej)
                        })
                    })
                }
                static race(promises){
                    return new Promise((res, rej)=>{
                        promises.map(p=>Promise.resolve(p).then(res, rej))
                    })
                }
                static withResolvers(){
                    let resolve, reject;
                    const promise = new Promise((res, rej) => {
                        resolve = res;
                        reject = rej;
                    });
                    return {resolve, reject, promise}
                }

                *[Symbol.iterator]() {
                    while (this.#state === void 0) yield
                    if (this.#state){return this.#value}
                    else{throw this.#value}
                }
            }

            globalThis.Async = function(genFn){
                let fn = (...args)=>new Promise((res,rej)=>{
                    TS.add(function*(){
                        try{
                            res(yield* genFn(...args))
                        }catch(e){
                            rej(e)
                        }
                    }())
                })
                Reflect.ownKeys(genFn).map(e=>Object.defineProperty(fn,e,{
                    value:genFn[e]
                }))
                fn.__proto__ = genFn.__proto__
                return fn
            }
        },
        "timing"(){
            globalThis.sleep = function (ms) {
                return (function* () {
                    const start = Date.now()
                    while (Date.now() - start < ms) yield
                })()
            }

            globalThis.setTimeout = function (fn, delay, ...params) {
                return TS.add((function* () {
                    yield* sleep(delay)
                    fn(...params)
                })())
            }

            globalThis.setInterval = function (fn, delay, ...params) {
                return TS.add((function* () {
                    while (true) {
                        yield* sleep(delay)
                        fn(...params)
                    }
                })())
            }

            globalThis.clearTimeout = function (id) { TS.del(id) }

            globalThis.clearInterval = function (id) { TS.del(id) }
        }
    },
    "override":{ // needs to be executed IMMEDIATELY
        "index"({require}){
            require("./compile")
            require("./globalthis")
        },
        "compile"(){
            Reflect.ownKeys(globalThis)
                .filter(e=>String(e).match(/^_(?!_ses)/))
                .map(e=>{
                    let og = globalThis[e]

                    if(typeof og === "function"){
                        globalThis[e] = function(...args){
                            let out = og(...args)
                            console.log("[INTERCEPT]", e, args, out);
                            return out
                        }
                    }
                })
        },
        "globalthis"(){
            (({Infinity, NaN, undefined, isFinite, isNaN, parseFloat, parseInt, decodeURI, decodeURIComponent, encodeURI, encodeURIComponent, Array, BigInt, Boolean, EvalError, Map, Number, Object, Proxy, RangeError, ReferenceError, Set, String, SyntaxError, TypeError, URIError, WeakMap, WeakSet, Iterator, AggregateError, JSON, Reflect, escape, unescape, Date, Error, RegExp, Symbol, Math, globalThis, Function, module, exports, require, api, console, myId, playerId, thisPos})=>{
                let clone = function (root) {
                    let seen = new WeakMap();
                
                    function copy(obj) {
                        if (obj === null || !["object", "function"].includes(typeof obj)) {
                            return obj;
                        }
                
                        if (seen.has(obj)) return seen.get(obj);
                
                        let type = typeof obj;
                        let array = Array.isArray(obj);
                
                        let out;
                
                        if (type === "function") {
                            out = function(...args) {
                                if (new.target) {
                                    let result = Reflect.construct(
                                        obj,
                                        args,
                                        new.target === out ? obj : new.target
                                    );
                                
                                    if (
                                        new.target === out &&
                                        result !== null &&
                                        (typeof result === "object" || typeof result === "function")
                                    ) {
                                        Object.setPrototypeOf(result, out.prototype);
                                    }
                                
                                    return result;
                                }
                
                                return Reflect.apply(obj, this, args);
                            };
                        } else {
                            out = array ? [] : {};
                        }
                
                        seen.set(obj, out);
                
                        for (let key of Reflect.ownKeys(obj)) {
                            let desc = Reflect.getOwnPropertyDescriptor(obj, key);
                
                            if ("value" in desc) {
                                desc.value = copy(desc.value);
                            }
                
                            if (desc.get || desc.set) {
                                let getter = desc.get;
                                let setter = desc.set;
                
                                let isWrapped = fn =>
                                    fn && !Function.prototype.toString.call(fn)
                                        .includes("[native code]");
                
                                if (isWrapped(getter) && "originalValue" in getter) {
                                    desc.value = copy(getter.originalValue);
                                    delete desc.get;
                                    delete desc.set;
                                    desc.writable = true;
                                } else {
                                    if (getter) desc.get = copy(getter);
                                    if (setter) desc.set = copy(setter);
                                }
                            }
                
                            desc.configurable = true;
                            if ("writable" in desc) desc.writable = true;
                
                            let current = Reflect.getOwnPropertyDescriptor(out, key);
                
                            if (current && !current.configurable) {
                                if ("value" in desc && current.writable) {
                                    Reflect.defineProperty(out, key, {
                                        value: desc.value,
                                        writable: true
                                    });
                                }
                                continue;
                            }
                
                            Reflect.defineProperty(out, key, desc);
                        }
                
                        Object.setPrototypeOf(
                            out,
                            copy(Object.getPrototypeOf(obj))
                        );
                
                        if (type === "function" && obj.prototype) {
                            let originalProto = obj.prototype;
                            let clonedProto = copy(originalProto);
                
                            let current = Reflect.getOwnPropertyDescriptor(out, "prototype");
                
                            if (current && current.writable) {
                                Reflect.defineProperty(out, "prototype", {
                                    value: clonedProto
                                });
                            }
                
                            if (
                                clonedProto &&
                                (typeof clonedProto === "object" ||
                                typeof clonedProto === "function")
                            ) {
                                Reflect.defineProperty(clonedProto, "constructor", {
                                    value: out,
                                    writable: true,
                                    enumerable: false,
                                    configurable: true
                                });
                            }
                        }
                
                        return out;
                    }
                
                    return copy(root);
                }
            
                let GLOBAL = clone(globalThis)
                
                if(typeof WITH=="undefined"){
                    let CURR=()=>Object.getPrototypeOf(globalThis)
                    
                    let INJECTED = ["console", "Date","api"]
            
                    let stack = [GLOBAL];
            
                    let resolve = key => {
                        for (let i = stack.length - 1; i >= 0; i--) {
                            let scope = stack[i];
            
                            if (
                                key in scope &&
                                !scope[Symbol.unscopables]?.[key]
                            ) {
                                return i;
                            }
                        }
            
                        return -1;
                    };
            
                    let run = fn => {
                        let restore = Object.getPrototypeOf(globalThis);
            
                        Object.setPrototypeOf(globalThis, GLOBAL);
            
                        try {
                            return fn();
                        } finally {
                            Object.setPrototypeOf(globalThis, restore);
                        }
                    };
            
                    let SCOPE = new Proxy(Object.create(null), {
                        has(target, key) {
                            return run(() => resolve(key) !== -1);
                        },
            
                        get(target, key) {
                            return run(() => {
                                let index = resolve(key);
            
                                if (index === -1) {
                                    return undefined;
                                }
            
                                let owner = stack[index];
            
                                return Reflect.get(owner, key, owner);
                            });
                        },
            
                        set(target, key, value) {
                            return run(() => {
                                let index = resolve(key);
            
                                let owner = stack[index === -1 ? 0 : index];
            
                                return Reflect.set(owner, key, value, owner);
                            });
                        },
            
                        deleteProperty(target, key) {
                            return run(() => {
                                let index = resolve(key);
            
                                if (index === -1) {
                                    return true;
                                }
            
                                return Reflect.deleteProperty(stack[index], key);
                            });
                        }
                    });
                    
                    Reflect.ownKeys(globalThis).map(key=>{
                        if (INJECTED.includes(key)) {
                            try{
                                let store = globalThis[key]
                                let getT = 0
                                let setT = 0
                                Object.defineProperty(globalThis,key,{
                                    get(){return (getT===(getT=Date.now()))?CURR()[key]:store},
                                    set(v){(setT===(setT=Date.now()))?CURR()[key]=v:store=v;return true},
                                    configurable:false,
                                    enumerable:false
                                })
                            }catch{}
                        }else{
                            delete globalThis[key]
                        }
                    })
                
                    Object.setPrototypeOf(globalThis,GLOBAL)
            
                    GLOBAL.globalThis = GLOBAL;
            
                    GLOBAL.WITH = (scope = {}, fn=()=>{}) => {
                        let bindingObject = Object(scope);
                        let restore = Object.getPrototypeOf(globalThis);
            
                        stack.push(bindingObject);
            
                        try {
                            Object.setPrototypeOf(globalThis, SCOPE);
            
                            return Reflect.apply(fn, undefined, []);
                        } finally {
                            stack.pop();
                            Object.setPrototypeOf(globalThis, restore);
                        }
                    };
            
                    console.log("DONE")
                }
            })(globalThis);
        }
    },
    "polyfill":{
        "index"({require}){
            require("./class"),
            require("./safeproxy")
            require("./console")
            require("./date")
            require("./function")
        },
        "class"(){
            globalThis.Class = (()=>{
                let S = Symbol("Symbol(Class.meta)")
                let D = Symbol("Symbol(Class.def)")

                let C = (opts)=>{
                    let {value, props, proxy, meta={}} = opts
                    value[S]=meta
                    value[D]=opts

                    if(props){ 
                        Object.defineProperties(value, props)
                        let proto = Reflect.getPrototypeOf(props)
                        if(proto !== Object.prototype){
                            Reflect.setPrototypeOf(value, proto)
                        }
                    } 

                    if(proxy){value = new Proxy(value, proxy)}
                    return value
                }

                //Bootstrapping 
                return C({
                    value:C,
                    props:{
                        extends:{
                            value(base, ext){
                                if(base[S]?.extends){return base[S].extends(base, ext)}
                                Reflect.setPrototypeOf(ext.prototype, base.prototype)
                                Reflect.defineProperty(ext.prototype,"constructor",ext)
                                Reflect.setPrototypeOf(ext, base)
                                return ext
                            }
                        },
                        super: {
                            value: new Proxy({}, {
                                get(_, key) {
                                    let method = C[D].props[key]?.value

                                    if (typeof method !== "function") {
                                        throw TypeError(`Class.super.${String(key)} is not a function`)
                                    }

                                    return (...args) => Reflect.apply(method, C, args)
                                }
                            })
                        },
                        meta:{value:S},
                        def:{value:D},
                        __proto__:new Proxy({__proto__:null},{
                            get(_, key){
                                return ({[key](...args){
                                    let override = args[0]?.[S]?.[key]
                                    return typeof override === "function"
                                        ? Reflect.apply(override, args[0], args)
                                        : (()=>{throw TypeError(`Class.${key} is not a function`)})()
                                }})[key];
                            },
                            set(_, key, value){
                                return Reflect.defineProperty(C, key, {
                                    value(...args){
                                        let override = args[0]?.[S]?.[key]
                                        return typeof override === "function"
                                            ? Reflect.apply(override, args[0], args)
                                            : Reflect.apply(value, C, args)
                                    }
                                })
                            }
                        })
                    },
                })
            })();
        },
        "safeproxy"(){
            globalThis.SafeProxy = (T, H) => {
                let D = function(){}.bind(null);
                
                delete D.name
                delete D.length
                D.__proto__ = null
                
                let R = {
                    isExtensible:()=>true,
                    preventExtensions:()=>false,
                    defineProperty:()=>false,
                    getOwnPropertyDescriptor:()=>void 0,
                }
                
                let P = new Proxy(D,Object.fromEntries(
                    Reflect.ownKeys(Reflect).map(op=>[op, (_, ...a)=>{
                        let trap = (H[op] ?? Reflect[op])
                        let out = trap(T, ...a)
                        return (R[op] ?? (()=>out))()
                    }])
                ))
                
                return P
            }
        },
        "helper"({exports}){
            exports.def = function(obj, desc){
                Object.defineProperties(
                    obj,
                    Object.fromEntries(
                        Object.entries(desc).map(([k,value])=>[k, {
                            value,
                            writable:true,
                            enumerable:true,
                            configurable:true
                        }])
                    )
                )
            }
        },
        "console"({require}) {
            let {def} = require("./helper")

            let counters = {__proto__:null}
            let timers = {__proto__:null}
            let groupDepth = 0

            let log = console.log

            let label = (name, ...args) => {
                log(" ".repeat(4).repeat(groupDepth) + `[${name}]`, ...args)
            }

            let level = (name) => (...args) => {
                label(name, ...args)
            }

            def(console, {
                assert(cond, ...args) {
                    if (!cond) label("ASSERT", "Assertion Failed:", ...args)
                },

                log: level("LOG"),
                info: level("INFO"),
                warn: level("WARN"),
                error: level("ERROR"),
                debug: level("DEBUG"),

                count(name = "default") {
                    let count = (counters[name] ?? 0) + 1
                    counters[name] = count
                    label("COUNT", `${name}: ${count}`)
                },

                countReset(name = "default") {
                    delete counters[name]
                },

                time(name = "default") {
                    if (name in timers) {
                        label("TIME", `Timer '${name}' already exists`)
                        return
                    }

                    timers[name] = Date.now()
                },

                timeLog(name = "default", ...args) {
                    if (!(name in timers)) {
                        label("TIME", `Timer '${name}' does not exist`)
                        return
                    }

                    label("TIME", `${name}: ${Date.now() - timers[name]}ms`, ...args)
                },

                timeEnd(name = "default") {
                    if (!(name in timers)) {
                        label("TIME", `Timer '${name}' does not exist`)
                        return
                    }

                    let elapsed = Date.now() - timers[name]
                    delete timers[name]

                    label("TIME", `${name}: ${elapsed}ms`)
                },

                group(...args) {
                    label("GROUP", ...args)
                    groupDepth++
                },

                groupCollapsed(...args) {
                    label("GROUP", ...args)
                    groupDepth++
                },

                groupEnd() {
                    groupDepth = Math.max(0, groupDepth - 1)
                }
            })
        },
        "date"({require}) {
            let {def} = require("./helper")

            def(Date, {})
        },
        "function"({require}) {
            let {def} = require("./helper")

            def(Function, {
                isCallable(target){
                    try {
                        let proxy = new Proxy(target,{apply(){}})
                        proxy()
                        return true
                    } catch {return false}
                },
                isConstructor(target){
                    try {
                        let proxy = new Proxy(target,{construct:()=>({})})
                        new proxy()
                        return true
                    } catch {return false}
                }
            })
        }
    },
    "runtime":{
        "index"({require}){
            require("./detect")
        },
        "detect"(){
            globalThis.ENGINE = {
                get name(){
                    return Object.isFrozen(Object) ? "V8" : "QuickJS"
                },
                get scope(){
                    let scope = "WorldCode"
                    Pure(() => scope = "CodeBlock")
                    return scope
                }
            }
        }
    },
    INIT(files = BGE.FS){
        let cache = new Map();

        function resolve(id = "", base = []) {
            let parts = id.split("/");
            let path = parts[0] === "." || parts[0] === ".."
                ? [...base]
                : [];

            for (let part of parts) {
                if (!part || part === ".") continue;

                if (part === "..") {
                    path.pop();
                    continue;
                }

                path.push(part);
            }

            let current = files;

            for (let part of path) {
                current = current?.[part];

                if (current === undefined) {
                    throw new Error(`Cannot find module '${id}'`);
                }
            }

            if (typeof current !== "function") {
                throw new Error(`'${id}' is not a module`);
            }

            return {
                factory: current,
                directory: path.slice(0, -1)
            };
        }

        function pack(factory, require) {
            let module = {
                id: factory.name,
                exports: {},
                loaded: false,
                evaluating: false,
                require
            };

            return module
        }

        function init(factory, require) {
            let module = cache.get(factory);

            if (!module) {
                module = pack(factory, require);
                cache.set(factory, module);
            }

            return module;
        }

        function exec(factory, require) {
            let module = init(factory, require);

            if (module.loaded || module.evaluating) {
                return module.exports;
            }

            module.evaluating = true;

            try {
                let result = factory({
                    module,
                    get exports() {
                        return module.exports;
                    },
                    require: module.require
                });

                if (result !== undefined) {
                    module.exports = result;
                }

                module.loaded = true;
            } catch (error) {
                cache.delete(factory);
                throw error;
            } finally {
                module.evaluating = false;
            }

            return module.exports;
        }

        function create(base = []) {
            return Object.assign(function (id) {
                let { factory, directory } = resolve(id, base);

                return exec(factory, create(directory));
            }, {
                resolve(id) {
                    return resolve(id, base).factory;
                },

                load(id) {
                    let { factory, directory } = resolve(id, base);

                    return init(factory, create(directory));
                },

                esm(exports, def) {
                    for (let key of Reflect.ownKeys(def)) {
                        Object.defineProperty(exports, key, {
                            enumerable: true,
                            get: () => def[key]
                        });
                    }

                    return exports;
                },

                cjs(module, value) {
                    module.exports = value;
                    return value;
                },

                get cache() {
                    return cache;
                }
            });
        }

        let require = create()

        return require("index.js");
    }
}

BGE()
