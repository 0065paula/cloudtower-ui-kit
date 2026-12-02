import SwitchWithText from "@src/coreX/SwitchWithText";
import { render } from "@testing-library/react";
import React from "react";
import { describe, it } from "vitest";

describe("SwitchWithText", () => {
  it("h5_css", ({ expect }) => {
    const { container } = render(<SwitchWithText checked={true} />);

    expect({
      linaria: true,
      dom: container,
    }).toMatchInlineSnapshot(`
      <div>
        <span
          class=enabled-switch,
        .enabled-switch {
          display: flex;
          align-items: center;
        }

        .enabled-text {
          margin-right: 8px;
        }

        >
          <span
            class=enabled-text
          >
            启用
          </span>
          <button
            aria-checked=true
            class=ant-switch,
        &.ant-switch {
          min-width: 40px;
          height: 24px;
          background: var(--fill-neutral-trans-5);
          overflow: hidden;

          &:focus {
            box-shadow: none;
          }

          &:not(.ant-switch-disabled) {
            &:not(.ant-switch-checked):hover {
              background: var(--gray-gray-a60-6);
            }

            &:focus-visible {
              outline: 2px solid var(--stroke-outstanding-base);
              outline-offset: 2px;
              box-shadow: none;
            }
          }
        }
        &.ant-switch-small {
          min-width: 26px;
          height: 16px;
        }
        &.ant-switch-large {
          min-width: 52px;
          height: 32px;
        }

        &.ant-switch .ant-switch-handle {
          height: 20px;
          width: 20px;
          &::before {
            border-radius: 10px;
            transition-delay: 120ms;
          }
        }
        &.ant-switch-small .ant-switch-handle {
          height: 14px;
          width: 14px;
          top: 1px;
          left: 1px;
        }
        &.ant-switch-large .ant-switch-handle {
          height: 28px;
          width: 28px;
          &::before {
            border-radius: 14px;
          }
        }

        &.ant-switch-checked {
          background-color: var(--fill-positive-indicator);

          &:not(.ant-switch-disabled):hover {
            background-color: var(--fill-positive-dark);

            :root[data-theme="dark"] & {
              background-color: var(--fill-positive-bright);
            }
          }
        }
        &.ant-switch-checked .ant-switch-handle {
          left: calc(100% - 20px - 2px);
        }
        &.ant-switch-small.ant-switch-checked .ant-switch-handle {
          left: calc(100% - 14px - 1px);
        }
        &.ant-switch-large.ant-switch-checked .ant-switch-handle {
          left: calc(100% - 28px - 2px);
        }

        &.ant-switch-disabled {
          opacity: 1;
          cursor: not-allowed;
          transition: none;
          border: none;
          background: var(--fill-neutral-opaque-3);

          &:focus,
          &:focus-visible {
            outline: none;
            box-shadow: none;
          }

          .ant-switch-handle::before {
            background-color: var(--fill-neutral-opaque-6);
            box-shadow: none;
            transition: none;
          }

          &.ant-switch-checked {
            background-color: color-mix(
              in srgb,
              var(--fill-positive-indicator) 35%,
              transparent
            );

            :root[data-theme="dark"] & {
              background-color: color-mix(
                in srgb,
                var(--fill-positive-indicator) 25%,
                transparent
              );
            }
          }
        }
      ,switch,ant-switch-checked
            role=switch
            type=button
          >
            <div
              class=ant-switch-handle
            />
            <span
              class=ant-switch-inner
            />
          </button>
        </span>
      </div>
    `);
  });
});
