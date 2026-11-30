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
    if (mark === "OpenCode") {
      return (
        <span
          aria-hidden="true"
          data-usage-mark={mark}
          className={className}
          style={{
            backgroundColor: "currentColor",
            mask: `url("${marks[mark]}") center / contain no-repeat`,
            WebkitMask: `url("${marks[mark]}") center / contain no-repeat`,
          }}
        />
      );
    }
    return (
      <img aria-hidden="true" alt="" data-usage-mark={mark} className={className} src={marks[mark]} />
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
