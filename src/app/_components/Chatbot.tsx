"use client";

import React from "react";
import { CopilotKit } from "@copilotkit/react-core";
import { CopilotPopup } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";
import { DEFAULT_MESSAGE } from "@/data/constants";
import { site } from "@/data/site";

// Loaded only when site.chatbot.runtimeUrl is set (see page.tsx and ChatbotLoader), so visitors
// don't download the chatbot library while it is turned off.
const Chatbot: React.FC = () => {
  const makeSystemMessage = (
    contextString: string,
    additionalInstructions?: string
  ): string => `${contextString} ${additionalInstructions || DEFAULT_MESSAGE}`;

  return (
    <CopilotKit runtimeUrl={site.chatbot.runtimeUrl}>
      <div
        style={
          { "--copilot-kit-primary-color": "#1A1A1A" } as React.CSSProperties
        }
      >
        <CopilotPopup
          labels={{
            title: site.chatbot.title,
            initial: site.chatbot.greeting,
          }}
          makeSystemMessage={makeSystemMessage}
          defaultOpen={false}
        />
      </div>
    </CopilotKit>
  );
};

export default Chatbot;
