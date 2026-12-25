/**
    TSDocs

    # instead of @ to explain

    TSDoc API:

    #type {type} - set a type
    #typedef {type} typename - define a type alias
    #template {type} T - set a template type

    #type {import("path")}  // import returns void, syntax import(...)[type] is how it survives
    #import * as Type from "path" // Type is namespace, breaks if put inside other types
    #import {Type} from "path" // can be used inside other types

    #enum {type} - set an enum type

    #ts-expect-error
    #ts-check
    #ts-nocheck
    #ts-ignore

    // .d.ts - imports {Types} into scope, returns types
    // .js - imports {Types} into scope, returns void
**/

/* Utilitys */ ;{
    /**
        @template T
        @template [N=1]
        @template {number[]} [Depth=[]]
        @typedef {Depth['length'] extends N
            ? T
            : T extends string | number | boolean | null | undefined
                ? T & {}
                : T extends readonly (infer U)[]
                    ? Expand<U, N, [...Depth, 0]>[]
                    : T extends (infer U)[]
                        ? Expand<U, N, [...Depth, 0]>[]
                        : T extends object
                            ? { [K in keyof T]: Expand<T[K], N, [...Depth, 0]> }
                            : T} Expand
    **/
}; /* Bloxd Types */ ;{
    /**
        @import * as Bloxd_Index from "@bloxd"
        @import * as Plugins_Debug from "@plugins/debug"
        @import * as Plugins_Dialogue from "@plugins/dialogue"
        @import * as Plugins_Helpers from "@plugins/helpers"
        @import * as Plugins_SessionBasedGame from "@plugins/sessionBasedGame"
    **//**
        @typedef {{
            bloxd:{
                index:{ GameApi:Bloxd_Index.GameApi, Console:Bloxd_Index.Console, EntityId:Bloxd_Index.EntityId, Pos:Bloxd_Index.Pos, LifeformId:Bloxd_Index.LifeformId, PlayerId:Bloxd_Index.PlayerId, PlayerDbId:Bloxd_Index.PlayerDbId, LifeformBodyPart:Bloxd_Index.LifeformBodyPart, PlayerAttemptDamageOtherPlayerOpts:Bloxd_Index.PlayerAttemptDamageOtherPlayerOpts, HittingSoundOverride:Bloxd_Index.HittingSoundOverride, DamageCause:Bloxd_Index.DamageCause, ItemName:Bloxd_Index.ItemName, EnchantmentAttributes:Bloxd_Index.EnchantmentAttributes, EnchantmentPerk:Bloxd_Index.EnchantmentPerk, EnchantmentTier:Bloxd_Index.EnchantmentTier, CustomTextStyling:Bloxd_Index.CustomTextStyling, TranslatedText:Bloxd_Index.TranslatedText, EntityName:Bloxd_Index.EntityName, Rank:Bloxd_Index.Rank, StyledIcon:Bloxd_Index.StyledIcon, FontSize:Bloxd_Index.FontSize, StyledText:Bloxd_Index.StyledText, TextStyle:Bloxd_Index.TextStyle, ProgressBar:Bloxd_Index.ProgressBar, StyledKeyBinding:Bloxd_Index.StyledKeyBinding, NoaAction:Bloxd_Index.NoaAction, ClientOption:Bloxd_Index.ClientOption, EarthSkyBox:Bloxd_Index.EarthSkyBox, Vec3:Bloxd_Index.Vec3, LobbyLeaderboardInfo:Bloxd_Index.LobbyLeaderboardInfo, TextWithDisplayOptions:Bloxd_Index.TextWithDisplayOptions, CustomButtonsType:Bloxd_Index.CustomButtonsType, CustomButtonType:Bloxd_Index.CustomButtonType, HeaderChip:Bloxd_Index.HeaderChip, DialogueText:Bloxd_Index.DialogueText, SpeechVoice:Bloxd_Index.SpeechVoice, SpeechVoicePreset:Bloxd_Index.SpeechVoicePreset, SpeechSynth:Bloxd_Index.SpeechSynth, SpeechSynthWaveform:Bloxd_Index.SpeechSynthWaveform, SpeechIntonation:Bloxd_Index.SpeechIntonation, GunshotOrigin:Bloxd_Index.GunshotOrigin, CameraSettings:Bloxd_Index.CameraSettings, DefaultCameraSettings:Bloxd_Index.DefaultCameraSettings, FixedCameraSettings:Bloxd_Index.FixedCameraSettings, FollowCameraSettings:Bloxd_Index.FollowCameraSettings, PathCameraSettings:Bloxd_Index.PathCameraSettings, FrameCameraSettings:Bloxd_Index.FrameCameraSettings, CameraSettingsBase:Bloxd_Index.CameraSettingsBase, CameraEasing:Bloxd_Index.CameraEasing, CameraTransition:Bloxd_Index.CameraTransition, CameraPlayerFacing:Bloxd_Index.CameraPlayerFacing, CameraPlayerLook:Bloxd_Index.CameraPlayerLook, CameraTarget:Bloxd_Index.CameraTarget, CameraFollowAnchor:Bloxd_Index.CameraFollowAnchor, CameraOffsetSpace:Bloxd_Index.CameraOffsetSpace, CameraPathKeyframe:Bloxd_Index.CameraPathKeyframe, ShopCategoryKey:Bloxd_Index.ShopCategoryKey, ShopItemKey:Bloxd_Index.ShopItemKey, ShopItem:Bloxd_Index.ShopItem, ShopItemUserInput:Bloxd_Index.ShopItemUserInput, SmpShopItemMeta:Bloxd_Index.SmpShopItemMeta, SmpListingFeeRule:Bloxd_Index.SmpListingFeeRule, LoadoutShopItemMeta:Bloxd_Index.LoadoutShopItemMeta, LoadoutGunClass:Bloxd_Index.LoadoutGunClass, BedwarsShopItemMeta:Bloxd_Index.BedwarsShopItemMeta, BedwarsBoardStat:Bloxd_Index.BedwarsBoardStat, SchematicId:Bloxd_Index.SchematicId, ShopItemBadgeType:Bloxd_Index.ShopItemBadgeType, ShopCategoryConfig:Bloxd_Index.ShopCategoryConfig, SmpShopCategoryKind:Bloxd_Index.SmpShopCategoryKind, LoadoutShopCategory:Bloxd_Index.LoadoutShopCategory, BedwarsShopCategory:Bloxd_Index.BedwarsShopCategory, BedwarsShopTab:Bloxd_Index.BedwarsShopTab, OtherEntitySetting:Bloxd_Index.OtherEntitySetting, EntityMeshScalingMap:Bloxd_Index.EntityMeshScalingMap, EntityNamedNode:Bloxd_Index.EntityNamedNode, PlayerMeshNamedNode:Bloxd_Index.PlayerMeshNamedNode, ColourOrGradient:Bloxd_Index.ColourOrGradient, LinearGradient:Bloxd_Index.LinearGradient, LobbyLeaderboardValues:Bloxd_Index.LobbyLeaderboardValues, ChatTags:Bloxd_Index.ChatTags, NameTagInfo:Bloxd_Index.NameTagInfo, RankInfo:Bloxd_Index.RankInfo, HealthbarInfo:Bloxd_Index.HealthbarInfo, NameTagBorder:Bloxd_Index.NameTagBorder, HealthbarDisplay:Bloxd_Index.HealthbarDisplay, HealthbarColourGradient:Bloxd_Index.HealthbarColourGradient, NameTagBorderStyle:Bloxd_Index.NameTagBorderStyle, NameTagBorderTarget:Bloxd_Index.NameTagBorderTarget, MultilineTextBox:Bloxd_Index.MultilineTextBox, TempParticleSystemOpts:Bloxd_Index.TempParticleSystemOpts, ParticlePresetOpts:Bloxd_Index.ParticlePresetOpts, ParticleSystemOpts:Bloxd_Index.ParticleSystemOpts, VelocityGradient:Bloxd_Index.VelocityGradient, TimeColorGradient:Bloxd_Index.TimeColorGradient, RandomColorGradient:Bloxd_Index.RandomColorGradient, ParticlePresetId:Bloxd_Index.ParticlePresetId, AnimationSchema:Bloxd_Index.AnimationSchema, BlockbenchAnimationSchema:Bloxd_Index.BlockbenchAnimationSchema, LoopModeSchema:Bloxd_Index.LoopModeSchema, AnimationTimelineSchema:Bloxd_Index.AnimationTimelineSchema, KeyframeSchema:Bloxd_Index.KeyframeSchema, LerpPointSchema:Bloxd_Index.LerpPointSchema, Point:Bloxd_Index.Point, LerpModeSchema:Bloxd_Index.LerpModeSchema, BlockbenchLoopModeSchema:Bloxd_Index.BlockbenchLoopModeSchema, BlockbenchAnimationTimelineSchema:Bloxd_Index.BlockbenchAnimationTimelineSchema, TimestampString:Bloxd_Index.TimestampString, BlockbenchAnimationFrameSchema:Bloxd_Index.BlockbenchAnimationFrameSchema, BlockbenchLerpModeSchema:Bloxd_Index.BlockbenchLerpModeSchema, NodeSkeletonAnimationSchema:Bloxd_Index.NodeSkeletonAnimationSchema, NodeName:Bloxd_Index.NodeName, NodeAnimationSchema:Bloxd_Index.NodeAnimationSchema, BlockbenchBonesAnimationSchema:Bloxd_Index.BlockbenchBonesAnimationSchema, BlockbenchBoneAnimationSchema:Bloxd_Index.BlockbenchBoneAnimationSchema, MobId:Bloxd_Index.MobId, MobDbId:Bloxd_Index.MobDbId, BlockName:Bloxd_Index.BlockName, BlockId:Bloxd_Index.BlockId, WorldBlockChangedInfo:Bloxd_Index.WorldBlockChangedInfo, WorldBlockChangedCause:Bloxd_Index.WorldBlockChangedCause, GameChunk:Bloxd_Index.GameChunk, PersistedExtraInfo:Bloxd_Index.PersistedExtraInfo, StairsCorner:Bloxd_Index.StairsCorner, MobType:Bloxd_Index.MobType, ItemAttributes:Bloxd_Index.ItemAttributes, ItemDropOptions:Bloxd_Index.ItemDropOptions, AudioEntityOpts:Bloxd_Index.AudioEntityOpts, AnimParams:Bloxd_Index.AnimParams, HarvestType:Bloxd_Index.HarvestType, BlockMetadataModelType:Bloxd_Index.BlockMetadataModelType, SpecialToolDrop:Bloxd_Index.SpecialToolDrop, RecursiveReadonly:Bloxd_Index.RecursiveReadonly, Primitive:Bloxd_Index.Primitive, SoundType:Bloxd_Index.SoundType, GunStatsOverride:Bloxd_Index.GunStatsOverride, GunMetadata:Bloxd_Index.GunMetadata, NonOverridableStats:Bloxd_Index.NonOverridableStats, GunCategory:Bloxd_Index.GunCategory, WeaponComboInfo:Bloxd_Index.WeaponComboInfo, AnyMetadataItem:Bloxd_Index.AnyMetadataItem, CustomItemStat:Bloxd_Index.CustomItemStat, InvenItem:Bloxd_Index.InvenItem, RecipesForItem:Bloxd_Index.RecipesForItem, EntityType:Bloxd_Index.EntityType, NetworkedEntityType:Bloxd_Index.NetworkedEntityType, LifeformType:Bloxd_Index.LifeformType, ThrowableItem:Bloxd_Index.ThrowableItem, MobHerdId:Bloxd_Index.MobHerdId, MobSpawnOpts:Bloxd_Index.MobSpawnOpts, MobVariation:Bloxd_Index.MobVariation, MobSetting:Bloxd_Index.MobSetting, MobSettings:Bloxd_Index.MobSettings, MobItemDrop:Bloxd_Index.MobItemDrop, MobBurstAttackInfo:Bloxd_Index.MobBurstAttackInfo, MobArmour:Bloxd_Index.MobArmour, MobWarpTargetSpecialAttackInfo:Bloxd_Index.MobWarpTargetSpecialAttackInfo, MobCombatTetherCombatInfo:Bloxd_Index.MobCombatTetherCombatInfo, MobEvadeInfo:Bloxd_Index.MobEvadeInfo, MobChargeSpecialAttackInfo:Bloxd_Index.MobChargeSpecialAttackInfo, MobTameInfo:Bloxd_Index.MobTameInfo, MobPetInfo:Bloxd_Index.MobPetInfo, MobHealthRegenSettings:Bloxd_Index.MobHealthRegenSettings, MobBridgeInfo:Bloxd_Index.MobBridgeInfo, MobSlideInfo:Bloxd_Index.MobSlideInfo, MobJumpInfo:Bloxd_Index.MobJumpInfo, MobRandomFacingInfo:Bloxd_Index.MobRandomFacingInfo, ArmourPart:Bloxd_Index.ArmourPart, MobArmourPiece:Bloxd_Index.MobArmourPiece, TempMobParticleOpts:Bloxd_Index.TempMobParticleOpts, MobParticleOpts:Bloxd_Index.MobParticleOpts, MeshParticleSystemOpts:Bloxd_Index.MeshParticleSystemOpts, CommonMeshEntityOpts:Bloxd_Index.CommonMeshEntityOpts, PlayerPose:Bloxd_Index.PlayerPose, ItemNameWithEffects:Bloxd_Index.ItemNameWithEffects, LevelUpBonuses:Bloxd_Index.LevelUpBonuses, EffectOpts:Bloxd_Index.EffectOpts, PotionEffect:Bloxd_Index.PotionEffect, MobFeedLevelUpLevels:Bloxd_Index.MobFeedLevelUpLevels, MobLevelUpBonus:Bloxd_Index.MobLevelUpBonus, MobFeedLevel:Bloxd_Index.MobFeedLevel, InclusiveRange:Bloxd_Index.InclusiveRange, Bounds:Bloxd_Index.Bounds, MutableBounds:Bloxd_Index.MutableBounds, MobAiState:Bloxd_Index.MobAiState, MobAiStateParams:Bloxd_Index.MobAiStateParams, MobWorldView:Bloxd_Index.MobWorldView, MobAiStateOptions:Bloxd_Index.MobAiStateOptions, MeshEntityType:Bloxd_Index.MeshEntityType, MeshEntityOpts:Bloxd_Index.MeshEntityOpts, MeshEntityPhysicsOpts:Bloxd_Index.MeshEntityPhysicsOpts, BlockNameOrId:Bloxd_Index.BlockNameOrId, Cosmetics:Bloxd_Index.Cosmetics, LeaderboardMeshOpts:Bloxd_Index.LeaderboardMeshOpts, CosmeticType:Bloxd_Index.CosmeticType, CosmeticName:Bloxd_Index.CosmeticName, LeaderboardWindow:Bloxd_Index.LeaderboardWindow, QTEType:Bloxd_Index.QTEType, QTEClientParameters:Bloxd_Index.QTEClientParameters, QTEParametersForType:Bloxd_Index.QTEParametersForType, QTEDefinitions:Bloxd_Index.QTEDefinitions, ProgressBarQteParams:Bloxd_Index.ProgressBarQteParams, ProgressBarQteState:Bloxd_Index.ProgressBarQteState, TimedClickQteParams:Bloxd_Index.TimedClickQteParams, TimedClickQteState:Bloxd_Index.TimedClickQteState, GravityBarQteParams:Bloxd_Index.GravityBarQteParams, GravityBarQteState:Bloxd_Index.GravityBarQteState, PrecisionBarQteParams:Bloxd_Index.PrecisionBarQteParams, PrecisionBarQteState:Bloxd_Index.PrecisionBarQteState, RhythmClickQteParams:Bloxd_Index.RhythmClickQteParams, RhythmClickQteState:Bloxd_Index.RhythmClickQteState, QTERequestId:Bloxd_Index.QTERequestId, UiRequestId:Bloxd_Index.UiRequestId, IngameIconName:Bloxd_Index.IngameIconName, InbuiltEffectInfo:Bloxd_Index.InbuiltEffectInfo, PlayerPhysicsState:Bloxd_Index.PlayerPhysicsState, PhysicsTier:Bloxd_Index.PhysicsTier, PhysicsTiers:Bloxd_Index.PhysicsTiers, VehicleSeat:Bloxd_Index.VehicleSeat, SettableVehicleSetting:Bloxd_Index.SettableVehicleSetting, SettableVehicleSettingValue:Bloxd_Index.SettableVehicleSettingValue, VehicleSetting:Bloxd_Index.VehicleSetting, BlockVehicleSetting:Bloxd_Index.BlockVehicleSetting, ResolvedPhysicsSettings:Bloxd_Index.ResolvedPhysicsSettings, ByBlockRecordKey:Bloxd_Index.ByBlockRecordKey, DefaultPhysicsTypeSettings:Bloxd_Index.DefaultPhysicsTypeSettings, AllPhysicsSettings:Bloxd_Index.AllPhysicsSettings, ImpactCameraShakeOpts:Bloxd_Index.ImpactCameraShakeOpts, SteeringOpts:Bloxd_Index.SteeringOpts, FluidSkipOpts:Bloxd_Index.FluidSkipOpts, AirborneModeOpts:Bloxd_Index.AirborneModeOpts, AirborneMovementOpts:Bloxd_Index.AirborneMovementOpts, FallSpeedLimitOpts:Bloxd_Index.FallSpeedLimitOpts, HeadingAirborneMovement:Bloxd_Index.HeadingAirborneMovement, CameraDirectionAirborneMovement:Bloxd_Index.CameraDirectionAirborneMovement, PerBlockVehicleSetting:Bloxd_Index.PerBlockVehicleSetting, VehicleSettingValue:Bloxd_Index.VehicleSettingValue, BlockVehicleSettingValue:Bloxd_Index.BlockVehicleSettingValue, PerBlockVehicleSettingValue:Bloxd_Index.PerBlockVehicleSettingValue, MeshEntityVehicleType:Bloxd_Index.MeshEntityVehicleType, VehicleSpawnOpts:Bloxd_Index.VehicleSpawnOpts, AngleDir:Bloxd_Index.AngleDir, BlockRaycastResult:Bloxd_Index.BlockRaycastResult, MeshParticleSystemUpdates:Bloxd_Index.MeshParticleSystemUpdates, MeshParticleSystemUpdate:Bloxd_Index.MeshParticleSystemUpdate, UgcCurrencyInfo:Bloxd_Index.UgcCurrencyInfo, UserCallbacks:Bloxd_Index.UserCallbacks, WorldGamemode:Bloxd_Index.WorldGamemode, QueuedCommandId:Bloxd_Index.QueuedCommandId, QueuedStatusString:Bloxd_Index.QueuedStatusString, UiRequestClientParameters:Bloxd_Index.UiRequestClientParameters, CreatorProductInfo:Bloxd_Index.CreatorProductInfo, CreatorMembershipInfo:Bloxd_Index.CreatorMembershipInfo, MultiBlockInfo:Bloxd_Index.MultiBlockInfo, DamageInfo:Bloxd_Index.DamageInfo, BoughtShopItem:Bloxd_Index.BoughtShopItem, CreatorPurchasePromptOutcome:Bloxd_Index.CreatorPurchasePromptOutcome, OnPlayerChatObjectResponse:Bloxd_Index.OnPlayerChatObjectResponse, ChatMessageObject:Bloxd_Index.ChatMessageObject, FishingAttemptOptions:Bloxd_Index.FishingAttemptOptions, _TypeOf:Bloxd_Index._TypeOf, ItemMetaInfo:Bloxd_Index.ItemMetaInfo, BlockMetadataItem:Bloxd_Index.BlockMetadataItem, NonBlockMetadataItem:Bloxd_Index.NonBlockMetadataItem, LoadedChunk:Bloxd_Index.LoadedChunk, Song:Bloxd_Index.Song, ParticleSystemBlendMode:Bloxd_Index.ParticleSystemBlendMode, HalfblockPlacement:Bloxd_Index.HalfblockPlacement, WalkThroughType:Bloxd_Index.WalkThroughType, LobbyType:Bloxd_Index.LobbyType, PhysicsType:Bloxd_Index.PhysicsType, BoatTier:Bloxd_Index.BoatTier, GliderTier:Bloxd_Index.GliderTier, BalloonTier:Bloxd_Index.BalloonTier, SleepingTier:Bloxd_Index.SleepingTier, CarTier:Bloxd_Index.CarTier, MovementType:Bloxd_Index.MovementType, ExplosionType:Bloxd_Index.ExplosionType, ClientOptions:Bloxd_Index.ClientOptions, OtherEntitySettings:Bloxd_Index.OtherEntitySettings },
                globals:{ myId:myId, thisPos:thisPos, lobbyOwnerId:lobbyOwnerId, console:console, api:api, tick:tick, onClose:onClose, onPlayerJoin:onPlayerJoin, onPlayerLeave:onPlayerLeave, onPlayerJump:onPlayerJump, onRespawnRequest:onRespawnRequest, playerCommand:playerCommand, onPlayerChat:onPlayerChat, onPlayerAttemptChangeBlock:onPlayerAttemptChangeBlock, onPlayerChangeBlock:onPlayerChangeBlock, onPlayerDropItem:onPlayerDropItem, onPlayerPickedUpItem:onPlayerPickedUpItem, onPlayerSelectInventorySlot:onPlayerSelectInventorySlot, onBlockStand:onBlockStand, onBlockStandStart:onBlockStandStart, onBlockStandStop:onBlockStandStop, onPlayerAttemptCraft:onPlayerAttemptCraft, onPlayerCraft:onPlayerCraft, onPlayerAttemptOpenChest:onPlayerAttemptOpenChest, onPlayerOpenedChest:onPlayerOpenedChest, onPlayerMoveItemOutOfInventory:onPlayerMoveItemOutOfInventory, onPlayerMoveInvenItem:onPlayerMoveInvenItem, onPlayerMoveItemIntoIdxs:onPlayerMoveItemIntoIdxs, onPlayerSwapInvenSlots:onPlayerSwapInvenSlots, onPlayerMoveInvenItemWithAmt:onPlayerMoveInvenItemWithAmt, onPlayerAttemptAltAction:onPlayerAttemptAltAction, onPlayerAltAction:onPlayerAltAction, onPlayerClick:onPlayerClick, onPlayerClickUp:onPlayerClickUp, onClientOptionUpdated:onClientOptionUpdated, onMobSettingUpdated:onMobSettingUpdated, onInventoryUpdated:onInventoryUpdated, onChestUpdated:onChestUpdated, onWorldAttemptChangeBlock:onWorldAttemptChangeBlock, onWorldChangeBlock:onWorldChangeBlock, onCreateBloxdMeshEntity:onCreateBloxdMeshEntity, onEntityCollision:onEntityCollision, onPlayerAttemptSpawnMob:onPlayerAttemptSpawnMob, onWorldAttemptSpawnMob:onWorldAttemptSpawnMob, onPlayerSpawnMob:onPlayerSpawnMob, onWorldSpawnMob:onWorldSpawnMob, onWorldAttemptDespawnMob:onWorldAttemptDespawnMob, onMobDespawned:onMobDespawned, onPlayerAttemptSpawnVehicle:onPlayerAttemptSpawnVehicle, onWorldAttemptSpawnVehicle:onWorldAttemptSpawnVehicle, onPlayerSpawnVehicle:onPlayerSpawnVehicle, onWorldSpawnVehicle:onWorldSpawnVehicle, onVehicleDespawned:onVehicleDespawned, onEntityDeleted:onEntityDeleted, onPlayerAttack:onPlayerAttack, onPlayerDamagingOtherPlayer:onPlayerDamagingOtherPlayer, onPlayerDamagingMob:onPlayerDamagingMob, onMobDamagingPlayer:onMobDamagingPlayer, onMobDamagingOtherMob:onMobDamagingOtherMob, onAttemptKillPlayer:onAttemptKillPlayer, onPlayerKilledOtherPlayer:onPlayerKilledOtherPlayer, onMobKilledPlayer:onMobKilledPlayer, onPlayerKilledMob:onPlayerKilledMob, onMobKilledOtherMob:onMobKilledOtherMob, onPlayerPotionEffect:onPlayerPotionEffect, onPlayerReceivingKnockback:onPlayerReceivingKnockback, onPlayerDamagingMeshEntity:onPlayerDamagingMeshEntity, onPlayerBreakMeshEntity:onPlayerBreakMeshEntity, onPlayerUsedThrowable:onPlayerUsedThrowable, onPlayerThrowableHitTerrain:onPlayerThrowableHitTerrain, onTouchscreenActionButton:onTouchscreenActionButton, onTaskClaimed:onTaskClaimed, onChunkLoaded:onChunkLoaded, onPlayerRequestChunk:onPlayerRequestChunk, onItemDropCreated:onItemDropCreated, onPlayerStartChargingItem:onPlayerStartChargingItem, onPlayerFinishChargingItem:onPlayerFinishChargingItem, onPlayerAttemptFish:onPlayerAttemptFish, onPlayerSucceededFishCatch:onPlayerSucceededFishCatch, onPlayerFailedFishCatch:onPlayerFailedFishCatch, onPlayerFinishQTE:onPlayerFinishQTE, onPlayerToggledShopMenu:onPlayerToggledShopMenu, onPlayerPlayedEmote:onPlayerPlayedEmote, onPlayerEnteredVehicle:onPlayerEnteredVehicle, onPlayerExitedVehicle:onPlayerExitedVehicle, onPlayerBoughtShopItem:onPlayerBoughtShopItem, onPlayerPressedButton:onPlayerPressedButton, onPlayerReleasedButton:onPlayerReleasedButton, onUiRequestResponded:onUiRequestResponded, onPlayerProductPurchased:onPlayerProductPurchased, onPlayerMembershipChanged:onPlayerMembershipChanged, onPurchasePromptClosed:onPurchasePromptClosed, doPeriodicSave:doPeriodicSave, require:require },
                lib:{ Map:Map, MapConstructor:MapConstructor, Set:Set, SetConstructor:SetConstructor, Array:Array, ArrayConstructor:ArrayConstructor, Function:Function, Math:Math, NumberConstructor:NumberConstructor, ObjectConstructor:ObjectConstructor, ReadonlyArray:ReadonlyArray, RegExp:RegExp, RegExpConstructor:RegExpConstructor, String:String, StringConstructor:StringConstructor, Int8Array:Int8Array, Uint8Array:Uint8Array, Int16Array:Int16Array, Uint16Array:Uint16Array, Int32Array:Int32Array, Uint32Array:Uint32Array, Float32Array:Float32Array, Float64Array:Float64Array, Generator:Generator, GeneratorFunction:GeneratorFunction, GeneratorFunctionConstructor:GeneratorFunctionConstructor, SymbolConstructor:SymbolConstructor, IteratorYieldResult:IteratorYieldResult, IteratorReturnResult:IteratorReturnResult, Iterator:Iterator, Iterable:Iterable, IterableIterator:IterableIterator, IteratorObject:IteratorObject, ArrayIterator:ArrayIterator, IArguments:IArguments, MapIterator:MapIterator, SetIterator:SetIterator, StringIterator:StringIterator, Int8ArrayConstructor:Int8ArrayConstructor, Uint8ArrayConstructor:Uint8ArrayConstructor, Int16ArrayConstructor:Int16ArrayConstructor, Uint16ArrayConstructor:Uint16ArrayConstructor, Int32ArrayConstructor:Int32ArrayConstructor, Uint32ArrayConstructor:Uint32ArrayConstructor, Float32ArrayConstructor:Float32ArrayConstructor, Float64ArrayConstructor:Float64ArrayConstructor, IteratorResult:IteratorResult, BuiltinIteratorReturn:BuiltinIteratorReturn, ProxyHandler:ProxyHandler, ProxyConstructor:ProxyConstructor, Proxy:Proxy, Symbol:Symbol, JSON:JSON, ArrayBuffer:ArrayBuffer, ArrayBufferConstructor:ArrayBufferConstructor, ArrayBufferTypes:ArrayBufferTypes, RegExpMatchArray:RegExpMatchArray, RegExpExecArray:RegExpExecArray, Number:Number, RegExpStringIterator:RegExpStringIterator, Error:Error, ErrorConstructor:ErrorConstructor, PropertyDescriptor:PropertyDescriptor, Object:Object, FunctionConstructor:FunctionConstructor, CallableFunction:CallableFunction, NewableFunction:NewableFunction, Boolean:Boolean, BooleanConstructor:BooleanConstructor, ConcatArray:ConcatArray, ArrayLike:ArrayLike, ArrayBufferView:ArrayBufferView, PropertyKey:PropertyKey, ThisParameterType:ThisParameterType, OmitThisParameter:OmitThisParameter, Partial:Partial, Required:Required, Readonly:Readonly, Pick:Pick, Record:Record, Exclude:Exclude, Extract:Extract, Omit:Omit, ArrayBufferLike:ArrayBufferLike, NaN:NaN, Infinity:Infinity, eval:eval }
            },
            plugins:{
                debug:{ debugLog:typeof Plugins_Debug.debugLog },
                dialogue:{ clearDialogue:typeof Plugins_Dialogue.clearDialogue, sayDialogue:typeof Plugins_Dialogue.sayDialogue, DialogueOpts:Plugins_Dialogue.DialogueOpts },
                helpers:{ clearInterval:typeof Plugins_Helpers.clearInterval, clearTimeout:typeof Plugins_Helpers.clearTimeout, forceLoadChunk:typeof Plugins_Helpers.forceLoadChunk, getRandomItem:typeof Plugins_Helpers.getRandomItem, randomInt:typeof Plugins_Helpers.randomInt, setInterval:typeof Plugins_Helpers.setInterval, setTimeout:typeof Plugins_Helpers.setTimeout, shuffleArray:typeof Plugins_Helpers.shuffleArray, IntervalId:Plugins_Helpers.IntervalId, TimeoutId:Plugins_Helpers.TimeoutId },
                sessionBasedGame: { SessionBasedGame: typeof Plugins_SessionBasedGame.SessionBasedGame, SessionBasedPlayer: typeof Plugins_SessionBasedGame.SessionBasedPlayer, createGame: typeof Plugins_SessionBasedGame.createGame, BaseMapInfo: Plugins_SessionBasedGame.BaseMapInfo, BaseTeamInfo: Plugins_SessionBasedGame.BaseTeamInfo, MapSource: Plugins_SessionBasedGame.MapSource, SessionBasedGameSetupOptions: Plugins_SessionBasedGame.SessionBasedGameSetupOptions }
            }
        }} Files
    **/
}; /* BGE */ ;{
    /**
        @typedef {{
            (): void;
            new (): never,
            args: IArguments,

            settings: BGE.Settings,
            FS:{
                (): BGE.require,
                _files: {
                    [string]: BGE["FS"]["_files"] | ({require: BGE.require, module: object})=> any
                }
            }
        }} BGE
    **//**
        @typedef {{
            compile: string[],
            engine: {
                name: string,
                scope: any
            },
            debug: {
                enabled: boolean,
                verbose: boolean
            }
        }} BGE.Settings
    **//**
        @typedef {{
            (id: string): any
            resolve(id: string): (any) => any;
            load(id: string): any;
            esm(exports: any, def: any): any;
            cjs(module: any, value: any): any;
            readonly cache: Map<any, any>;
        }} BGE.require
    **/
};

/**
    - Start: INIT with settings, (describe entire loader if needs to)
    - Multi Step Initilisation (call from certain places, needed so it works correctly)

    - BGE completely file bootstrapped
        - multiple diff file types
        - all share 1 shared argument object, so other tools can edit what args BGE gets
**/


/**
    @template returnType
    @type {(callback: ()=>returnType) => returnType}
**/
/* @__NO_SIDE_EFFECTS__ */
function Pure(fn) {
    return fn()
}

/**
    @template T
    @type {(item: T) => T}
**/
function unknown(e){
    return new Proxy(e,{})
}

/** @type {BGE} **/
let BGE = function(...args){
    let [mode] = args

    BGE.args = args

    console.log(`[BOOT]`, mode)

    return BGE.require(`BGE/${mode}/index`)
}

BGE.files = {
    "BGE":{
        "index"(){
            BGE.options = {}
            BGE.settings = {}

            let factory=()=>{
                let files = BGE.files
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

                function isGenerator(factory) {
                    return Object.prototype.toString.call(factory) === "[object GeneratorFunction]";
                }

                function* exec(factory, require) {
                    let module = init(factory, require);

                    if (module.loaded || module.evaluating) {
                        return module.exports;
                    }

                    module.evaluating = true;

                    try {
                        let result = factory({
                            module,
                            exports: module.exports,
                            require: module.require
                        });

                        if (isGenerator(factory)) {
                            result = yield* result;
                        }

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
                        let local = exec(factory, create(directory));

                        return isGenerator(factory)
                            ? local 
                            : local.next().value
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

                return require
            }

            BGE.require = factory()
        },
        "start":{
            "index"({require}){
                require("./settings")
                require("./globalthis")

                return (...args)=>BGE(...args)
            },
            "settings"(){
                ;([
                    {
                        engine: {
                            name: BGE.settings.engine.name = Object.isFrozen(Object)?"ses":"quickjs",
                            scope: BGE.settings.engine.scope,
                        } = {},
                        debug: {
                            enabled: BGE.settings.debug.enabled = false,
                            verbose: BGE.settings.debug.verbose = false
                        } = {}
                    } = {}
                ] = [
                    {
                        compile: BGE.settings.compile = [],
                        engine: BGE.settings.engine = {},
                        debug: BGE.settings.debug = {}
                    } = {}
                ] = BGE.args);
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
                
                    let GLOBAL = ({
                        "ses":()=>clone(globalThis),
                        "quickjs":()=>globalThis
                    })[BGE.settings.engine.name]()
                    
                    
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
                        let restore = GLOBAL.WITH.START(scope)

                        try {
                            return Reflect.apply(fn, undefined, []);
                        } finally {
                            GLOBAL.WITH.END(restore)
                        }
                    };

                    GLOBAL.WITH.START=(scope)=>{
                        let bindingObject = Object(scope);
                        let restore = Object.getPrototypeOf(globalThis);
            
                        stack.push(bindingObject);
                        Object.setPrototypeOf(globalThis, SCOPE);

                        return restore
                    }

                    GLOBAL.WITH.END=(restore)=>{
                        stack.pop();
                        Object.setPrototypeOf(globalThis, restore);
                    }
                })(globalThis);
            }
        },
        "end":{
            "index"({require}){
                require("./callback")
            },
            "callback"({require}){
                let {Date} = globalThis

                let ALL = globalThis.ALL = (key, args) => {}
                
                let boot = require("../boot/index")
                
                let store = {}
                let calls = []
                let bootTime = Date.now()
                let reset = false

                let safe=(fn)=>{
                    try{
                        return fn()
                    }catch(e){
                        console.log("[ERROR]", e.name, e.message)
                    }
                }

                let exec=(key,args)=>(store[key].map((cb)=>{safe(()=>cb(...args))}),safe(()=>ALL(key, args)))

                let orig = globalThis.__proto__
                let handler = {
                    get(...args){
                        let [_, key] = args
                        if(bootTime === Date.now()){
                            store[key] ??= [];

                            let value =(...args)=>{
                                if(key === "tick" && !reset && boot?.next().done){
                                    globalThis.__proto__ = orig
                                    reset = true
                                    calls.map(([key,args])=>{
                                        exec(key,args)
                                    })
                                }

                                return reset
                                    ? exec(key,args)
                                    : void calls.push([key,args])
                            }

                            Object.defineProperty(globalThis, key, {
                                get:value,
                                set(v){store[key].push(v);return true}
                            })

                            return value
                        }else{ 
                            return Reflect.get(...args)
                        }
                    }
                }

                delete globalThis.tick
                
                globalThis.__proto__ = new Proxy(orig, handler)
            }
        },
        "boot":{
            "index"({require}){
                return (function*(){yield;
                    yield* require("async/index")
                    yield* require("override/index")
                    yield* require("polyfill/index")
                    yield* require("bloxd/index")
                    yield* require("finally/index")
                })()
            }
        }
    },
    "async":{
        *"index"({require}){yield;
            yield* require("./scheduler")
            yield* require("./promise")
            yield* require("./timing")
        },
        *"scheduler"(){yield;
            /** @type {GeneratorFunction} **/
            globalThis.GeneratorFunction = function*(){}.constructor
            /** @type {Generator} **/
            globalThis.Generator = function*(){}().constructor

            globalThis.TS = new (class TaskScheduler {
                /** 
                    @type {Record<
                        number,
                        { data: Generator; next: number; prev: number }
                    >}
                **/
                tasks = {
                    0: {
                        data: null,
                        next: 0, 
                        prev: 0 
                    }
                }
                /** @type {number} **/
                cursor = 0
                /** @type {number} **/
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
        },
        *"promise"(){yield;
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
                    let promise = new Promise((res, rej) => {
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

            globalThis.ASYNC = function(genFn){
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
        *"timing"(){yield;
            globalThis.sleep = function (ms) {
                return (function* () {
                    let start = Date.now()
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
    "override":{
        *"index"({require}){yield;
            yield* require("./compile/index")
        },
        "compile":{
            *"index"({require}){yield;
                yield* require("./fs")
                yield* require("./esbuild")
                yield* require(`./${BGE.settings.engine.name}`)
            },
            *"esbuild"(){yield;
                let ran = false
                globalThis.ESBUILD=Object.assign(
                    ()=>{
                        if(ran){return}
                        ran = true
                        Reflect.ownKeys(ESBUILD)
                            .filter(e=>String(e).match("__"))
                            .map(e=>{
                                let orig = ESBUILD[e]
                                
                                Object.defineProperty(ESBUILD, e, {
                                    get:()=>orig,
                                    set:(v)=>globalThis[e]=v,
                                    enumerable:true,
                                    configurable:true,
                                })
                                
                                globalThis[e] = orig
                            })
                    },
                    {
                        __create: Object.create,
                        __freeze: Object.freeze,
                        __defProp: Object.defineProperty,
                        __defProps: Object.defineProperties,
                        __getOwnPropDesc: Object.getOwnPropertyDescriptor,
                        __getOwnPropDescs: Object.getOwnPropertyDescriptors,
                        __getOwnPropNames: Object.getOwnPropertyNames,
                        __getOwnPropSymbols: Object.getOwnPropertySymbols,
                        __getProtoOf: Object.getPrototypeOf,
                        __hasOwnProp: Object.prototype.hasOwnProperty,
                        __propIsEnum: Object.prototype.propertyIsEnumerable,
                        __reflectGet: Reflect.get,
                        __reflectSet: Reflect.set,

                        __knownSymbol: (name, symbol) => (symbol = Symbol[name]) ? symbol : Symbol.for('Symbol.' + name),
                        __typeError: msg => { throw TypeError(msg) },

                        __pow: Math.pow,

                        __defNormalProp: (obj, key, value) => key in obj
                            ? ESBUILD.__defProp(obj, key, {enumerable: true, configurable: true, writable: true, value})
                            : obj[key] = value,

                        __spreadValues: (a, b) => {
                            for (var prop in b ||= {})
                                if (ESBUILD.__hasOwnProp.call(b, prop))
                                    ESBUILD.__defNormalProp(a, prop, b[prop])
                            if (ESBUILD.__getOwnPropSymbols)

                                for (var prop of ESBUILD.__getOwnPropSymbols(b)) {

                                    if (ESBUILD.__propIsEnum.call(b, prop))
                                        ESBUILD.__defNormalProp(a, prop, b[prop])
                                }
                            return a
                        },
                        __spreadProps: (a, b) => ESBUILD.__defProps(a, ESBUILD.__getOwnPropDescs(b)),

                        __name: (target, value) => ESBUILD.__defProp(target, 'name', { value, configurable: true }),

                        __require:
                            /* @__PURE__ */ (x =>
                                typeof require !== 'undefined' ? require :
                                typeof Proxy !== 'undefined' ? new Proxy(x, {
                                    get: (a, b) => (typeof require !== 'undefined' ? require : a)[b]
                                }) : x
                            )(function(x) {
                                if (typeof require !== 'undefined') return require.apply(this, arguments)
                                throw Error('Dynamic require of "' + x + '" is not supported')
                            }),

                        __glob: map => path => {
                            var fn = map[path]
                            if (fn) return fn()
                            throw new Error('Module not found in bundle: ' + path)
                        },

                        __restKey: key => typeof key === 'symbol' ? key : key + '',
                        __objRest: (source, exclude) => {
                            var target = {}
                            for (var prop in source)
                                if (ESBUILD.__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
                                    target[prop] = source[prop]
                            if (source != null && ESBUILD.__getOwnPropSymbols)

                                for (var prop of ESBUILD.__getOwnPropSymbols(source)) {

                                    if (exclude.indexOf(prop) < 0 && ESBUILD.__propIsEnum.call(source, prop))
                                        target[prop] = source[prop]
                                }
                            return target
                        },

                        __esm: (fn, res, err) => function __init() {
                            if (err) throw err[0]
                            try {
                                return fn && (res = (0, fn[ESBUILD.__getOwnPropNames(fn)[0]])(fn = 0)), res
                            } catch (e) {
                                throw err = [e], e
                            }
                        },
                        __esmMin: (fn, res, err) => () => {
                            if (err) throw err[0]
                            try {
                                return fn && (res = fn(fn = 0)), res
                            } catch (e) {
                                throw err = [e], e
                            }
                        },

                        __commonJS: (cb, mod) => function __require() {
                            try {
                                return mod || (0, cb[ESBUILD.__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports
                            } catch (e) {
                                throw mod = 0, e
                            }
                        },
                        __commonJSMin: (cb, mod) => () => {
                            try {
                                return mod || cb((mod = { exports: {} }).exports, mod), mod.exports
                            } catch (e) {
                                throw mod = 0, e
                            }
                        },

                        __export: (target, all) => {
                            for (var name in all)
                                ESBUILD.__defProp(target, name, { get: all[name], enumerable: true })
                        },

                        __copyProps: (to, from, except, desc) => {
                            if (from && typeof from === 'object' || typeof from === 'function')

                                for (let key of ESBUILD.__getOwnPropNames(from))
                                    if (!ESBUILD.__hasOwnProp.call(to, key) && key !== except)
                                        ESBUILD.__defProp(to, key, { get: () => from[key], enumerable: !(desc = ESBUILD.__getOwnPropDesc(from, key)) || desc.enumerable })

                            return to
                        },

                        __reExport: (target, mod, secondTarget) => (
                            ESBUILD.__copyProps(target, mod, 'default'),
                            secondTarget && ESBUILD.__copyProps(secondTarget, mod, 'default')
                        ),

                        __toESM: (mod, isNodeMode, target) => (
                            target = mod != null ? ESBUILD.__create(ESBUILD.__getProtoOf(mod)) : {},
                            ESBUILD.__copyProps(
                                isNodeMode || !mod || !mod.__esModule
                                    ? ESBUILD.__defProp(target, 'default', { value: mod, enumerable: true })
                                    : target,
                                mod)
                        ),

                        __toCommonJS: mod => ESBUILD.__copyProps(ESBUILD.__defProp({}, '__esModule', { value: true }), mod),

                        __decorateClass: (decorators, target, key, kind) => {
                            var result = kind > 1 ? void 0 : kind ? ESBUILD.__getOwnPropDesc(target, key) : target
                            for (var i = decorators.length - 1, decorator; i >= 0; i--)
                                if (decorator = decorators[i])
                                    result = (kind ? decorator(target, key, result) : decorator(result)) || result
                            if (kind && result) ESBUILD.__defProp(target, key, result)
                            return result
                        },
                        __decorateParam: (index, decorator) => (target, key) => decorator(target, key, index),

                        __decoratorStart: base => [, , , ESBUILD.__create(base?.[ESBUILD.__knownSymbol('metadata')] ?? null)],
                        __decoratorStrings: ['class', 'method', 'getter', 'setter', 'accessor', 'field', 'value', 'get', 'set'],
                        __expectFn: fn => fn !== void 0 && typeof fn !== 'function' ? ESBUILD.__typeError('Function expected') : fn,
                        __decoratorContext: (kind, name, done, metadata, fns) => ({ kind: ESBUILD.__decoratorStrings[kind], name, metadata, addInitializer: fn =>
                            done._ ? ESBUILD.__typeError('Already initialized') : fns.push(ESBUILD.__expectFn(fn || null)) }),
                        __decoratorMetadata: (array, target) => ESBUILD.__defNormalProp(target, ESBUILD.__knownSymbol('metadata'), array[3]),
                        __runInitializers: (array, flags, self, value) => {
                            for (var i = 0, fns = array[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value)
                            return value
                        },
                        __decorateElement: (array, flags, name, decorators, target, extra) => {
                            var fn, it, done, ctx, access, k = flags & 7, s = !!(flags & 8), p = !!(flags & 16)
                            var j = k > 3 ? array.length + 1 : k ? s ? 1 : 2 : 0, key = ESBUILD.__decoratorStrings[k + 5]
                            var initializers = k > 3 && (array[j - 1] = []), extraInitializers = array[j] || (array[j] = [])
                            var desc = k && (
                                !p && !s && (target = target.prototype),
                                k < 5 && (k > 3 || !p) &&
                            ESBUILD.__getOwnPropDesc(k < 4 ? target : { get [name]() { return ESBUILD.__privateGet(this, extra) }, set [name](x) { return ESBUILD.__privateSet(this, extra, x) } }, name)
                            )
                            k ? p && k < 4 && ESBUILD.__name(extra, (k > 2 ? 'set ' : k > 1 ? 'get ' : '') + name) : ESBUILD.__name(target, name)

                            for (var i = decorators.length - 1; i >= 0; i--) {
                                ctx = ESBUILD.__decoratorContext(k, name, done = {}, array[3], extraInitializers)

                                if (k) {
                                    ctx.static = s, ctx.private = p, access = ctx.access = { has: p ? x => ESBUILD.__privateIn(target, x) : x => name in x }
                                    if (k ^ 3) access.get = p ? x => (k ^ 1 ? ESBUILD.__privateGet : ESBUILD.__privateMethod)(x, target, k ^ 4 ? extra : desc.get) : x => x[name]
                                    if (k > 2) access.set = p ? (x, y) => ESBUILD.__privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name] = y
                                }

                                it = (0, decorators[i])(k ? k < 4 ? p ? extra : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1

                                if (k ^ 4 || it === void 0) ESBUILD.__expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra = it : desc[key] = it : target = it)
                                else if (typeof it !== 'object' || it === null) ESBUILD.__typeError('Object expected')
                                else ESBUILD.__expectFn(fn = it.get) && (desc.get = fn), ESBUILD.__expectFn(fn = it.set) && (desc.set = fn), ESBUILD.__expectFn(fn = it.init) && initializers.unshift(fn)
                            }

                            return k || ESBUILD.__decoratorMetadata(array, target),
                                desc && ESBUILD.__defProp(target, name, desc),
                                p ? k ^ 4 ? extra : desc : target
                        },

                        __publicField: (obj, key, value) => (
                            ESBUILD.__defNormalProp(obj, typeof key !== 'symbol' ? key + '' : key, value)
                        ),
                        __accessCheck: (obj, member, msg) => (
                            member.has(obj) || ESBUILD.__typeError('Cannot ' + msg)
                        ),
                        __privateIn: (member, obj) => (
                            Object(obj) !== obj ? ESBUILD.__typeError('Cannot use the "in" operator on this value') :
                            member.has(obj)
                        ),
                        __privateGet: (obj, member, getter) => (
                            ESBUILD.__accessCheck(obj, member, 'read from private field'),
                            getter ? getter.call(obj) : member.get(obj)
                        ),
                        __privateAdd: (obj, member, value) => (
                            member.has(obj) ? ESBUILD.__typeError('Cannot add the same private member more than once') :
                            member instanceof WeakSet ? member.add(obj) : member.set(obj, value)
                        ),
                        __privateSet: (obj, member, value, setter) => (
                            ESBUILD.__accessCheck(obj, member, 'write to private field'),
                            setter ? setter.call(obj, value) : member.set(obj, value),
                            value
                        ),
                        __privateMethod: (obj, member, method) => (
                            ESBUILD.__accessCheck(obj, member, 'access private method'),
                            method
                        ),
                        __earlyAccess: (name) => {
                            throw ReferenceError('Cannot access "' + name + '" before initialization')
                        },

                        __privateWrapper: (obj, member, setter, getter) => ({
                            set _(value) { ESBUILD.__privateSet(obj, member, value, setter) },
                            get _() { return ESBUILD.__privateGet(obj, member, getter) },
                        }),

                        __superGet: (cls, obj, key) => ESBUILD.__reflectGet(ESBUILD.__getProtoOf(cls), key, obj),
                        __superSet: (cls, obj, key, val) => (ESBUILD.__reflectSet(ESBUILD.__getProtoOf(cls), key, val, obj), val),

                        __superWrapper: (cls, obj, key) => ({
                            get _() { return ESBUILD.__superGet(cls, obj, key) },
                            set _(val) { ESBUILD.__superSet(cls, obj, key, val) },
                        }),

                        __template: (cooked, raw) => ESBUILD.__freeze(ESBUILD.__defProp(cooked, 'raw', { value: ESBUILD.__freeze(raw || cooked.slice()) })),

                        __async: (__this, __arguments, generator) => {
                            return new Promise((resolve, reject) => {
                                var fulfilled = value => {
                                    try {
                                        step(generator.next(value))
                                    } catch (e) {
                                        reject(e)
                                    }
                                }
                                var rejected = value => {
                                    try {
                                        step(generator.throw(value))
                                    } catch (e) {
                                        reject(e)
                                    }
                                }
                                var step = x => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected)
                                step((generator = generator.apply(__this, __arguments)).next())
                            })
                        },

                        __await: function (promise, isYieldStar) {
                            this[0] = promise
                            this[1] = isYieldStar
                        },
                        __asyncGenerator: (__this, __arguments, generator) => {
                            var resume = (k, v, yes, no) => {
                                try {
                                    var x = generator[k](v), isAwait = (v = x.value) instanceof ESBUILD.__await, done = x.done
                                    Promise.resolve(isAwait ? v[0] : v)
                                        .then(y => isAwait
                                            ? resume(k === 'return' ? k : 'next', v[1] ? { done: y.done, value: y.value } : y, yes, no)
                                            : yes({ value: y, done }))
                                        .catch(e => resume('throw', e, yes, no))
                                } catch (e) {
                                    no(e)
                                }
                            }, method = (k, call, wait, clear) => it[k] = x => (
                                call = new Promise((yes, no, run) => (
                                    run = () => resume(k, x, yes, no),
                                    q ? q.then(run) : run())),
                                clear = () => q === wait && (q = 0),
                                q = wait = call.then(clear, clear),
                                call
                            ), q, it = {}
                            return generator = generator.apply(__this, __arguments),
                                it[ESBUILD.__knownSymbol('asyncIterator')] = () => it,
                                method('next'),
                                method('throw'),
                                method('return'),
                                it
                        },
                        __yieldStar: value => {
                            var obj = value[ESBUILD.__knownSymbol('asyncIterator')], isAwait = false, method, it = {}
                            if (obj == null) {
                                obj = value[ESBUILD.__knownSymbol('iterator')]()
                                method = k => it[k] = x => obj[k](x)
                            } else {
                                obj = obj.call(value)
                                method = k => it[k] = v => {
                                    if (isAwait) {
                                        isAwait = false
                                        if (k === 'throw') throw v
                                        return v
                                    }
                                    isAwait = true
                                    return {
                                        done: false,
                                        value: new ESBUILD.__await(new Promise(resolve => {
                                            var x = obj[k](v)
                                            if (!(x instanceof Object)) ESBUILD.__typeError('Object expected')
                                            resolve(x)
                                        }), 1),
                                    }
                                }
                            }
                            return it[ESBUILD.__knownSymbol('iterator')] = () => it,
                                method('next'),
                                'throw' in obj ? method('throw') : it.throw = x => { throw x },
                                'return' in obj && method('return'),
                                it
                        },


                        __forAwait: (obj, it, method) =>
                            (it = obj[ESBUILD.__knownSymbol('asyncIterator')])
                                ? it.call(obj)
                                : (obj = obj[ESBUILD.__knownSymbol('iterator')](),
                                    it = {},
                                    method = (key, fn) =>
                                        (fn = obj[key]) && (it[key] = arg =>
                                            new Promise((yes, no, done) => (
                                                arg = fn.call(obj, arg),
                                                done = arg.done,
                                                Promise.resolve(arg.value)
                                                    .then(value => yes({ value, done }), no)
                                            ))),
                                    method('next'),
                                    method('return'),
                                    it),

                        __using: (stack, value, async) => {
                            if (value != null) {
                                if (typeof value !== 'object' && typeof value !== 'function') ESBUILD.__typeError('Object expected')
                                var dispose, inner
                                if (async) dispose = value[ESBUILD.__knownSymbol('asyncDispose')]
                                if (dispose === void 0) {
                                    dispose = value[ESBUILD.__knownSymbol('dispose')]
                                    if (async) inner = dispose
                                }
                                if (typeof dispose !== 'function') ESBUILD.__typeError('Object not disposable')
                                if (inner) dispose = function() { try { inner.call(this) } catch (e) { return Promise.reject(e) } }
                                stack.push([async, dispose, value])
                            } else if (async) {
                                stack.push([async])
                            }
                            return value
                        },
                        __callDispose: (stack, error, hasError) => {
                            var E = typeof SuppressedError === 'function' ? SuppressedError :
                                function (e, s, m, _) { return _ = Error(m), _.name = 'SuppressedError', _.error = e, _.suppressed = s, _ }
                            var fail = e => error = hasError ? new E(e, error, 'An error was suppressed during disposal') : (hasError = true, e)
                            var next = (it) => {
                                while (it = stack.pop()) {
                                    try {
                                        var result = it[1] && it[1].call(it[2])
                                        if (it[0]) return Promise.resolve(result).then(next, (e) => (fail(e), next()))
                                    } catch (e) {
                                        fail(e)
                                    }
                                }
                                if (hasError) throw error
                            }
                            return next()
                        }
                    },
                    (BGE.settings.engine.name === "quickjs"
                        ? {
                            __toBinaryNode: unknown(globalThis).Uint8Array.fromBase64 || (base64 => new unknown(globalThis).Uint8Array(Buffer.from(base64, 'base64'))),
                            __toBinary: unknown(globalThis).Uint8Array.fromBase64 || /* @__PURE__ */ (() => {
                                var table = new unknown(globalThis).Uint8Array(128)
                                for (var i = 0; i < 64; i++) table[i < 26 ? i + 65 : i < 52 ? i + 71 : i < 62 ? i - 4 : i * 4 - 205] = i
                                return base64 => {
                                    var n = base64.length, bytes = new unknown(globalThis).Uint8Array((n - (base64[n - 1] == '=') - (base64[n - 2] == '=')) * 3 / 4 | 0)
                                    for (var i = 0, j = 0; i < n;) {
                                        var c0 = table[base64.charCodeAt(i++)], c1 = table[base64.charCodeAt(i++)]
                                        var c2 = table[base64.charCodeAt(i++)], c3 = table[base64.charCodeAt(i++)]
                                        bytes[j++] = (c0 << 2) | (c1 >> 4)
                                        bytes[j++] = (c1 << 4) | (c2 >> 2)
                                        bytes[j++] = (c2 << 6) | c3
                                    }
                                    return bytes
                                }
                            })()
                        }
                        : {}
                    )
                )

                if(BGE.settings.compile.includes("ESBUILD")){ESBUILD()}
            },
            *"ses"({require}){yield;
                globalThis.SES=()=>{
                    Reflect.ownKeys(globalThis)
                        .filter(e=>String(e).match("__ses_"))
                        .map(e=>SES[e] = globalThis[e])
                }

                SES()
            },
            *"quickjs"(){yield;},
            *"fs"(){yield;
                let data = {}

                WITH({Object:{prototype:{hasOwnProperty:{call:(f)=>data.file = f}}}},()=>{
                    globalThis.require("../test.js")
                })

                data.plugin = globalThis.__bloxdWorldCodePlugins

                ;(data.file ?? {}).__proto__ = (data.plugin ?? {}).__proto__ = null;

                globalThis.fs = {
                    get files(){return data.file},
                    get plugins(){return data.plugin},
                    type(path){
                        return path.match(/^\@plugins\//) ? "plugin" : "file"
                    },
                    read(path){
                        return data[fs.type(path)][path]
                    },
                    write(path, data){
                        return data[fs.type(path)][path] = data
                    },
                    exists(path){
                        return path in data[fs.type(path)]
                    }
                }
            }
        },
    },
    "polyfill":{
        *"index"({require}){yield;
            yield* require("./global/index")
            yield* require("./syntax/index")
            yield* require("./extra/index")
        },
        "global":{
            *"index"({require}){yield;
                yield* require("./console")
                yield* require("./date")
                yield* require("./function")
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
            *"console"({require}) {yield;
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
            *"date"({require}) {yield;
                let {def} = require("./helper")

                def(Date, {})
            },
            *"function"({require}) {yield;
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
            },
        },
        "syntax":{
            *"index"({require}){
                yield* require("./class")
                yield* require("./typescript")
                yield* require("./keyword")
            },
            *"class"(){yield;
                globalThis.CLASS = (()=>{
                    let S = Symbol("Symbol(CLASS.meta)")
                    let D = Symbol("Symbol(CLASS.def)")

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
                                            throw TypeError(`CLASS.super.${String(key)} is not a function`)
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
                                            : (()=>{throw TypeError(`CLASS.${key} is not a function`)})()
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
            *"typescript"(){yield;
                globalThis.ENUM =(props, obj={})=> {
                    let count = 0
                    
                    return Object.entries(props).reduce((prev,[k,v])=>{
                        v = v === undefined ? count : v
                        prev[prev[k] = v] = k
                        if (Number.isFinite(v)) count = v + 1;
                        return prev
                    },obj)
                }

                globalThis.NAMESPACE = (factory, parent={}) => {
                    factory(parent);

                    return parent;
                };
            },
            *"keyword"(){yield;
                globalThis.TYPEOF=(e)=>Object.prototype.toString.call(e).slice(8,-1)
            }
        },
        "extra":{
            *"index"({require}){yield;
                yield* require("./safeproxy")
            },
            *"safeproxy"(){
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
        }
    },
    "bloxd":{
        *"index"({require}){yield;
            yield* require("./types")
        },
        *"types"({require}){yield;
            class Entity {
                id;

            }
            class Lifeform extends Entity {

            }
            class Player extends Lifeform {

            }
            class Mob extends Lifeform {

            }
            class Pos {

            }
            class Block {

            }
            class Schematic extends Block {

            }
        },
    },
    "finally":{
        *"index"(){yield;
            console.log("[BGE LOADED]")
        }
    }
}

;BGE.files.BGE.index();

exports.BGE=(...args)=>{
    BGE.args = args

    Object.defineProperty(globalThis, "tick", {
        get(){
            BGE("end");
            return globalThis.tick
        },
        set(v){},
        enumerable:true,
        configurable:true,
    })

    return BGE("start")
}
