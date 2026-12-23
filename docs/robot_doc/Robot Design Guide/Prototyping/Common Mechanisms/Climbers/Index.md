---
sidebar_position: 8
---

# Climbers

import {
  TelescopingWinch,
  ElevatorClimber,
  HookArmClimber,
  RollerGripClimber,
  LiftingLegs,
  RatchetPawl,
} from '@site/src/components/Mechanisms/climbers';

## What is a Climber?

A climber is a mechanism designed to lift your robot off the ground and attach to elevated structures during the endgame period of a match. Climbing is often a high-scoring activity that can determine the outcome of close matches. The design of your climber depends on the game's specific climbing structure, height requirements, weight distribution, and time constraints for deployment.

---

## Common Climber Types

### Rope

Rope climbers are designed to climb vertical ropes or cables. These mechanisms typically grip or wrap around the rope and use motors or winches to pull the robot upward.

<iframe width="560" height="315" src="https://www.youtube.com/embed/8bRPn1RfwLk?start=35" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Bar

Bar climbers are designed to grab onto and climb horizontal or angled bars. These are among the most common climber types in FRC, using hooks, claws, or grippers to latch onto the bar structure.

#### Horizontal Bar
<iframe width="560" height="315" src="https://www.youtube.com/embed/_hTyXQUgYLE?start=203" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### Vertical Bar
<iframe width="560" height="315" src="https://www.youtube.com/embed/ISnO6BCw4w4?start=38" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### Bar hanging from chain

<iframe width="560" height="315" src="https://www.youtube.com/embed/kfg6I2UIN_Q?start=56" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<iframe width="315" height="560" src="https://www.youtube.com/embed/xmFHGYCxSz0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Platform

Platform climbers are designed to climb onto elevated platforms or surfaces. The robot positions itself and uses mechanisms to pull, push, or drive itself onto the platform.

<iframe width="560" height="315" src="https://www.youtube.com/embed/CFMhKSxmZys" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<iframe width="560" height="315" src="https://www.youtube.com/embed/SJ-yE_yEDnY?start=167" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Bar Traverse

Bar traverse climbers can move horizontally along a bar while suspended, allowing the robot to reposition or reach different climbing zones. These mechanisms combine hanging with lateral movement.

<iframe width="560" height="315" src="https://www.youtube.com/embed/I-IrVbsl_K8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<iframe width="560" height="315" src="https://www.youtube.com/embed/9s7zUlTgnDc" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<iframe width="560" height="315" src="https://www.youtube.com/embed/qQX1eJFwlHA?start=110" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Assistive/Buddy

Assistive or buddy climbers help other robots on the alliance climb by providing a platform, lift, or support structure. These mechanisms enable teamwork during endgame.

<iframe width="560" height="315" src="https://www.youtube.com/embed/2rOis6bgVoA?start=67" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Chain

Chain climbers traverse or climb chain structures, which present unique challenges due to the flexible, moving nature of chains compared to rigid bars or ropes.

<iframe width="560" height="315" src="https://www.youtube.com/embed/j5TfbD7Em8s?start=63" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<iframe width="560" height="315" src="https://www.youtube.com/embed/_mAsaiEyiTg?start=15" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>


---

## How Climbers Lift the Robot

The types above are grouped by what the robot climbs. The mechanisms below are the common ways to do the lifting. Most climbers use one of them, often with a ratchet or brake to hold the robot up.

:::warning[Climber Safety]
A climber can lift the whole robot, so it can also crush fingers. Keep hands clear, and never stand under a hanging robot.
:::

### Telescoping Climber with Winch

Nested tubes put a hook over the bar, and a winch pulls the robot up to it. This is one of the most common FRC climbers.

<TelescopingWinch />

**How it works:** Springs push the tubes up when the winch lets out rope. The robot drives in so the hook sits over the bar. The winch then reels the rope in, and with the hook held by the bar, the robot rises.

**Pros:**
- Light and compact
- The motor pulls through a rope, which is strong for its weight
- Available as ready-made kits

**Cons:**
- Springs only push up lightly, so the hook must not catch on anything
- Rope can tangle or come off the drum
- Side loads can bend the tubes

---

### Elevator Climber

The robot uses an [elevator](../Lifts/#elevator) with hooks to lift itself.

<ElevatorClimber />

**How it works:** The elevator raises the hooks above the bar, then drives back down. The hooks stay on the bar, so the robot goes up instead. Some teams use the same elevator that scores game pieces.

**Pros:**
- Can reuse the scoring elevator, saving weight and motors
- Powered in both directions, so it does not depend on springs

**Cons:**
- The elevator must be strong enough to hold the whole robot
- Gearing for fast scoring may be too weak for climbing

---

### Rotating Hook Arm

A strong rotating arm hooks the bar and lifts the robot by continuing to turn.

<HookArmClimber />

**How it works:** The arm swings its hook onto the bar. The bar holds the hook in place, so turning the arm further raises the robot. Pairs of these arms can pass a robot from bar to bar.

**Pros:**
- One simple joint
- Useful for [traversing](#bar-traverse) between bars

**Cons:**
- Needs very high torque and a large gear reduction
- The robot shifts sideways and can swing as it rises

---

### Roller Grip Climber

Grippy rollers squeeze a pole, rope or hanging cage and drive the robot up it like wheels.

<RollerGripClimber />

**How it works:** Arms close the rollers onto the pole from both sides. The rollers then turn in opposite directions, and friction carries the robot up. A brake or ratchet holds it there.

**Pros:**
- Can climb as high as the pole goes
- No hook to line up

**Cons:**
- Depends on friction, so it can slip
- Needs strong squeezing force
- Rollers wear quickly

---

### Lifting Legs

Legs push the robot up to the height of a [platform](#platform) so it can drive on.

<LiftingLegs />

**How it works:** All legs push down together to raise the robot level. Small wheels on the legs roll it forward. Once the front is over the platform, the front legs lift. The robot rolls further and the rear legs lift last.

**Pros:**
- Keeps the robot level
- Works when there is nothing to grab above

**Cons:**
- Many steps, so it takes time or good automation
- Legs must stay in sync or the robot tips
- Adds weight on both ends

---

### Ratchet and Pawl

A ratchet is not a climber by itself. It is a part added to a climber so the robot stays up after the motors lose power at the end of the match.

<RatchetPawl />

**How it works:** A spring holds a pawl against a toothed wheel. The pawl clicks over the teeth as the winch pulls in. When the motor stops, the pawl catches a tooth and the wheel cannot turn back. A small servo or solenoid can pull the pawl clear to lower the robot.

**Pros:**
- Holds the robot with no power
- Small, cheap and strong

**Cons:**
- The climber cannot reverse unless the pawl is released
- The robot drops slightly until the next tooth catches

---

## Additional Resources

- **[Climbers by Type](https://www.projectb.net.au/resources/robot-mechanisms/#CL)** - This resource covers different climber types and provides examples of how teams have designed and used them. It includes videos and detailed explanations of climbing strategies.
