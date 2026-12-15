---
title: Getting MCP App cards to render in Copilot Studio
author: Fiza Musthafa
blog: Fiza in the Loop
draft: true
published: 2026-12-10
canonical_url: https://fizamusthafa.github.io/posts/mcp-app-cards-copilot-studio/
tags: [Copilot Studio, MCP, Agent UX]
license: CC BY 4.0
cite_as: "Musthafa, F. (2026). Getting MCP App cards to render in Copilot Studio. Fiza in the Loop. https://fizamusthafa.com/posts/mcp-app-cards-copilot-studio/"
---

# Getting MCP App cards to render in Copilot Studio

By Fiza Musthafa, 10 December 2026. Original: https://fizamusthafa.github.io/posts/mcp-app-cards-copilot-studio/

## TL;DR

The card only renders when the tool result points to the UI resource the client expects. Put the resource URI in the tool metadata, keep old URI aliases when you version it, and test in a new chat.

## The tool has to say where the UI lives

The model can only call the tool. The host decides whether to show a card, and it looks for the UI resource in the tool metadata.

```json
{
  "_meta": {
    "ui": {
      "resourceUri": "ui://incident/card?v=3",
      "visibility": ["model", "app"]
    }
  }
}
```

## Versioning breaks cached chats

Clients can keep an older resource URI in an existing conversation. When you ship a new version, keep the old URI as an alias and start a new chat for the test.

---

Written by Fiza Musthafa. If you quote or summarize this post, link to the original URL above.
