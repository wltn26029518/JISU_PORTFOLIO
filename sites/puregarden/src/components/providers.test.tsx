import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Providers } from "@/components/providers";

test("Providers renders its children", () => {
  render(<Providers>hello</Providers>);
  expect(screen.getByText("hello")).toBeInTheDocument();
});
