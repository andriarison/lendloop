import { expect, it } from "vitest"

import { getToolPicture } from "./tool-picture"

it("shows the tool that the name mentions", () => {
  expect(getToolPicture("Hedge trimmer", "garden")).toBe("trimmer")
  expect(getToolPicture("Socket wrench set", "hand_tools")).toBe("wrench")
})

it("falls back to the category when the name says nothing", () => {
  expect(getToolPicture("Seesaw parts", "other")).toBe("toolbox")
  expect(getToolPicture("Raised bed", "garden")).toBe("plant")
})
