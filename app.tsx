import { definePluginApp } from "@get-bb/plugin-sdk/app";
import { marks } from "./marks";

const usageProviders = {
  Kimi: "Kimi",
  "acp-kimi-code": "Kimi",
  Gemini: "Gemini",
  DeepSeek: "DeepSeek",
  "acp-opencode": "OpenCode",
} as const;

type Mark = keyof typeof marks;
type IconProps = { className?: string };

function providerIcon(mark: Mark) {
  return function UsageIcon({ className }: IconProps) {
    const mask = `url("${marks[mark]}") center / contain no-repeat`;
    return (
      <span
        aria-hidden="true"
        data-usage-mark={mark}
        className={className}
        style={{ backgroundColor: "currentColor", mask, WebkitMask: mask }}
      />
    );
  };
}

export default definePluginApp((app) => {
  for (const [providerId, mark] of Object.entries(usageProviders)) {
    app.slots.experimental_providerIcon({
      providerKind: "agent",
      providerId,
      icon: providerIcon(mark),
    });
  }
});
