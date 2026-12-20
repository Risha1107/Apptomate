// The minimal theme has no animated backgrounds. Every FX entry renders nothing,
// so pages that still ask for one (FX.home(), FX[slug]()) keep working unchanged.
export const FX = new Proxy({}, { get: () => () => null });
