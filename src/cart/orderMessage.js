import { CANDIES, PHONE_SMS } from "../data/menu";

const candyName = (id) => CANDIES.find((c) => c.id === id)?.name ?? id;

export function buildOrderMessage(items, total) {
  const lines = items.map((it) => {
    const picks = it.candies.length
      ? ` — ${it.candies.map(candyName).join(", ")}`
      : "";
    const chamoy =
      it.maxCandies === 0
        ? ""
        : it.chamoy === "extra"
          ? " — extra chamoy (+$1)"
          : " — regular chamoy";
    const escarchado = it.escarchado ? " — escarchado (+$1)" : "";
    return `• ${it.qty}× ${it.name} ($${it.price} each)${picks}${chamoy}${escarchado}`;
  });
  return [
    "Hola Heaven Sweets! 🎀 I'd like to place an order:",
    ...lines,
    `Total: $${total}`,
    "Sent from your website 💌",
  ].join("\n");
}

export function smsHref(message) {
  // iOS wants `&body=`, Android accepts `?body=` — `?&body=` works on both.
  return `sms:${PHONE_SMS}?&body=${encodeURIComponent(message)}`;
}
