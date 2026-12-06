/**
 * @file template-thumbnail-url.test.ts
 * @description Tests thumbnailUrl host, protocol, and owner-scoping validation in createTemplate.
 * @agent_note Uses node:test runner; exercises synchronous pre-lock validation without requiring a live database.
 */

import assert from "node:assert";
import { describe, it } from "node:test";
import { createTemplate, TemplateValidationError } from "../src/services/template-lifecycle.js";

describe("createTemplate thumbnailUrl validation", () => {
  const ownerId = "user-123";
  const cloudinaryPublicId = `templates/${ownerId}/sample`;

  it("rejects untrusted host containing res.cloudinary.com in path", async () => {
    await assert.rejects(
      async () =>
        createTemplate({
          ownerId,
          name: "Sample Template",
          cloudinaryPublicId,
          thumbnailUrl: `https://evil.com/res.cloudinary.com/templates/${ownerId}/thumb.png`,
        }),
      (err: unknown) =>
        err instanceof TemplateValidationError && err.code === "INVALID_THUMBNAIL_URL"
    );
  });

  it("rejects non-https protocol on res.cloudinary.com", async () => {
    await assert.rejects(
      async () =>
        createTemplate({
          ownerId,
          name: "Sample Template",
          cloudinaryPublicId,
          thumbnailUrl: `http://res.cloudinary.com/demo/image/upload/templates/${ownerId}/thumb.png`,
        }),
      (err: unknown) =>
        err instanceof TemplateValidationError && err.code === "INVALID_THUMBNAIL_URL"
    );
  });

  it("rejects malformed thumbnailUrl", async () => {
    await assert.rejects(
      async () =>
        createTemplate({
          ownerId,
          name: "Sample Template",
          cloudinaryPublicId,
          thumbnailUrl: "not-a-valid-url",
        }),
      (err: unknown) =>
        err instanceof TemplateValidationError && err.code === "INVALID_THUMBNAIL_URL"
    );
  });

  it("rejects owner path spoofing in query string", async () => {
    await assert.rejects(
      async () =>
        createTemplate({
          ownerId,
          name: "Sample Template",
          cloudinaryPublicId,
          thumbnailUrl: `https://res.cloudinary.com/demo/image/upload/other.png?next=/templates/${ownerId}/thumb.png`,
        }),
      (err: unknown) =>
        err instanceof TemplateValidationError && err.code === "INVALID_THUMBNAIL_URL"
    );
  });

  it("rejects mismatched CLOUDINARY_CLOUD_NAME when configured", async () => {
    const prevCloudName = process.env.CLOUDINARY_CLOUD_NAME;
    process.env.CLOUDINARY_CLOUD_NAME = "expected-cloud";
    try {
      await assert.rejects(
        async () =>
          createTemplate({
            ownerId,
            name: "Sample Template",
            cloudinaryPublicId,
            thumbnailUrl: `https://res.cloudinary.com/other-cloud/image/upload/templates/${ownerId}/thumb.png`,
          }),
        (err: unknown) =>
          err instanceof TemplateValidationError && err.code === "INVALID_THUMBNAIL_URL"
      );
    } finally {
      if (prevCloudName === undefined) {
        delete process.env.CLOUDINARY_CLOUD_NAME;
      } else {
        process.env.CLOUDINARY_CLOUD_NAME = prevCloudName;
      }
    }
  });
});
