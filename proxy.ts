export default function proxy() {
  throw new Error("Panic, proxy error");
}

export const config = {
  matcher: "/throw",
};
