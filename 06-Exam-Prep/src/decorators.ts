export function Upgraded(
  target: object,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  if (typeof descriptor.value !== "function") {
    throw new Error("Upgraded can only be applied to methods");
  }

  const original = descriptor.value;

  descriptor.value = function (...args: unknown[]) {
    const result = original.apply(this, args);

    return result * 1.75;
  };

  return descriptor;
}
