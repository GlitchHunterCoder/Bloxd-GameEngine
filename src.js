
let BGE = function(){
    BGE.FS.INIT()
    return 
}

BGE.FS = {
    "override":{
        "index"({require}){
            require("./class"),
            require("./safe_proxy")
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
        "safe_proxy"(){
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
        }
    },
    "index.js"({require}){
        require("override/index")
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

            return module;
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
