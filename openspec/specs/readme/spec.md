# readme Specification

## Purpose

What somebody sees first who opens this repository, and what keeps it true when the app changes.

## Requirements

### Requirement: The README shows how a secret travels

Below its first sentence the README SHALL show the way of a secret value, from a laptop to the component that needs it. The drawing SHALL say at each stop whether the value can be read there. It SHALL hold no value.

#### Scenario: The drawing names the secret of the app

- **WHEN** somebody gives the secret in `app.yaml` another name, and leaves the drawing as it was
- **THEN** the test fails, and names the secret
