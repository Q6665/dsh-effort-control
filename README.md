# dsh-effort-control

Gives the agent a `set_reasoning_effort` tool so it can read and change the reasoning effort of its own session (`off` / `low` / `high` / `max`) without you clicking the model selector.

## Usage

```text
set_reasoning_effort {}                                  # read the current effort
set_reasoning_effort { level: "low" }                    # lower this session
set_reasoning_effort { level: "max" }                    # raise this session
set_reasoning_effort { level: "high", scope: "default" } # write the global default
```

## Install

```sh
dsh plugin --profile desktop add dsh-effort-control
```

## Notes

- The change is a durable session event; the next model request of the session uses the new effort.
- `scope: "default"` also affects new sessions and sessions without a recorded choice.
- It only changes effort for the current model (the provider/model route stays the same); it never switches models.
