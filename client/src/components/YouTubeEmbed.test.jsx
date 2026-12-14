import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { YouTubeEmbed } from "./YouTubeEmbed.jsx";

describe("YouTubeEmbed", () => {
  it("renders a privacy-enhanced iframe with an accessible title for a valid ID", () => {
    render(<YouTubeEmbed videoId="abcdefghijk" title="Imperial decree" />);

    const video = screen.getByTitle("Imperial decree");
    expect(video).toHaveAttribute(
      "src",
      "https://www.youtube-nocookie.com/embed/abcdefghijk"
    );
    expect(video).toHaveAttribute("loading", "lazy");
  });

  it.each(["", "short", "not a valid id"])(
    "renders nothing for an invalid video ID: %s",
    (videoId) => {
      const { container } = render(<YouTubeEmbed videoId={videoId} />);
      expect(container).toBeEmptyDOMElement();
    }
  );
});
