export {
  createReactParts,
  useToneAgent,
  useTonePrimitive as useReactTonePrimitive,
  type ReactPartsResult,
  type ReactRootExtraProps,
  type ReactSlotComponentProps,
  type ReactTagMap,
  type UseReactTonePrimitiveOptions,
  type UseReactTonePrimitiveResult,
  type UseToneAgentAttachConfig,
  type UseToneAgentResult,
} from "./adapters/react.tsx";
export {
  mountTonePicker,
  mountVanillaPrimitive,
  type MountTonePickerOptions,
  type VanillaMountOptions,
  type VanillaMountedPrimitive,
  type VanillaRepeatConfig,
  type VanillaRepeatItem,
  type VanillaSlotNode,
} from "./adapters/vanilla.ts";
export {
  createSolidPrimitiveFactory,
  createSolidTonePrimitive,
  toSolidSlotProps,
  type CreateSolidTonePrimitiveConfig,
  type SolidAccessor,
  type SolidReactivePrimitives,
  type SolidSetter,
  type SolidTonePrimitiveResult,
} from "./adapters/solid.ts";
export {
  createVueParts,
  useTonePrimitive as useVueTonePrimitive,
  type UseVueTonePrimitiveOptions,
  type UseVueTonePrimitiveResult,
  type VuePartsResult,
  type VueTagMap,
} from "./adapters/vue.ts";
export * from "./agent.ts";
export * from "./behaviors/index.ts";
export * from "./primitive.ts";
export * from "./primitives/index.ts";
export * from "./store.ts";
