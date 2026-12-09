---
title: AI Rules
lastUpdated: 2026-11-30
description: 'In AI Rules, you write instructions for the AI features in the Keboola platform.'
slug: 'management/project/ai-rules'
---



In the **AI Rules** settings (**Project settings** → **Kai Agent** → **Description generation**), you write instructions for the AI features in the Keboola platform. Currently, users can customize how the **AI Generated Descriptions** feature behaves and responds in different contexts.

**Customizable AI Instructions**

- Users can set default guidelines for how the AI should behave.
- They can create specific instructions for different components.
- This helps ensure the AI responds consistently and appropriately, following user-defined styles.  
  For instance, users might instruct the AI to write all descriptions in a specific language.

**Context-Aware Behavior**

- Different components can have their own specific rules.
- For example, when describing code, the AI might be instructed to follow a particular descriptive structure.
- When working with Flows, it might follow different writing guidelines.

## Global Instructions

**Global instructions** are the default guidelines that apply to all components. Type them in the text box under **Global instructions** to set the AI’s general behavior for generating descriptions.

## Component-Specific Instructions

**Component-specific instructions** allow you to define unique rules for individual components. This is useful when you want the AI to adapt its behavior depending on the context.  

For example, you might want the AI to use a more technical tone when describing code, and a more casual tone when describing Flows. **Note** that you can only select from components **that already have a configuration** in the project.

To add one, select the component in **Add component for specific instructions**:

![Description generation settings with Add component for specific instructions ringed](/management/project/ai-rules/ai-rules-add-component.png)

<!-- Checked 2026-12-09 in the screenshot project: Description generation still shows the same text under Component-specific instructions, and under Global instructions "Instructions applied to all components by default. Used to ensure consistency and shared behavior across the project." VERIFY(Nikita): do component-specific instructions add to the global ones or replace them? The UI text under Component-specific instructions says "Extend the default instructions for specific components. These custom instructions will be used instead of the default instructions when generating descriptions for the selected components." Check what the description generator sends and settle the paragraph and the example below. -->
The UI describes component-specific instructions as extending the default instructions. This page assumes the global instruction still applies to a component that has its own instruction.

For example, suppose you have:
- A global instruction: _“Write all texts in Czech language.”_
- A component-specific instruction for the **SQL Transformation** component: _“Write a brief high-level description focusing on inputs and outputs of the transformation in two paragraphs.”_

In this case, the final instruction for the **SQL Transformation** component will be:

```
Write all texts in Czech language. Write a brief high-level description focusing on inputs and outputs of the transformation in two paragraphs.
```
