---
sidebar_position: 7
---

# Shooters

import MechanismLibrary from '@site/src/components/MechanismLibrary';

## What is a Shooter?

A shooter is a mechanism designed to launch game pieces with speed and accuracy. Whether you're shooting balls, discs, or other objects, the goal is to consistently deliver game pieces to a target location. The choice of shooter depends on the game piece type, required launch velocity, accuracy needs, and available space on your robot.

---

## Common Shooter Types

### Hooded Shooter

A hooded shooter uses one or more wheels spinning horizontally to launch game pieces, with a curved surface (hood) to guide the game piece as it exits the flywheel(s). The game piece is fed between the wheels (or against a single wheel with a backing surface), and the friction between the spinning wheels and the game piece accelerates it forward. The hood can be either fixed or adjustable. Adjustable hood allows you to change the trajectory of the ball based on the hood position.

<iframe width="560" height="315" src="https://www.youtube.com/embed/O1K_qSjmpQc?start=3" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### Kicker Wheel

A kicker wheel is an additional wheel positioned usually at the end of the hood. The kicker wheel is usually spun at a different speed than the main flywheel. This reduces the amount of backspin on the game piece and adds more forward velocity for increased range.

<iframe width="560" height="315" src="https://www.youtube.com/embed/LmmfR_Qd3KI" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Directional Shooter

A directional shooter uses wheels to launch game pieces with control over trajectory and direction. The game piece travels through or against the wheels, gaining velocity as it's propelled by the spinning wheels.

#### Opposing Wheels

Opposing wheels use two wheels positioned across from each other to grip and launch the game piece. These shooters are aimed by changing the angle of the opposing wheels, allowing you to control the trajectory and direction of the shot.

<iframe width="560" height="315" src="https://www.youtube.com/embed/d41pDyWn6fk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### Single Wheel

A single wheel shooter uses a side wall and a center wheel to accelerate the game element. The game piece is compressed between the spinning wheel and the stationary side wall, which propels it forward.

<iframe width="315" height="560" src="https://www.youtube.com/embed/s4-nkc_b2Bc" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### Differential Speed

Differential speed shooters use two wheels spinning at different speeds to control the spin and trajectory of the game piece. By varying the speed difference between the wheels, you can adjust the spin on the game element.

<iframe width="315" height="560" src="https://www.youtube.com/embed/Ux6CsT9fVsE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Catapult

A catapult uses stored mechanical energy (typically from springs, rubber bands, or pneumatics) to rapidly accelerate an arm that launches the game piece. The arm rotates around a pivot point and releases the game piece at a specific angle.

<iframe width="560" height="315" src="https://www.youtube.com/embed/sWHwDfpeYjo?start=30" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Puncher

A puncher is similar to a catapult but uses a linear motion instead of a rotating arm. A piston or linear actuator rapidly extends to strike the game piece and launch it forward.

<iframe width="560" height="315" src="https://www.youtube.com/embed/PtRewwr59d8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Turret Shooter

A turret shooter is any of the above shooter types mounted on a rotating turret base, allowing the robot to aim and shoot without repositioning the entire robot.

<iframe width="560" height="315" src="https://www.youtube.com/embed/ISnO6BCw4w4?start=33" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

## 2026 Turret Shooter Comparison

Shooter numbers from nine 2026 (REBUILT) robots with turrets. Use them as a starting point when you pick wheels, gear ratios and compression for a new shooter, then prototype to find what works for your game piece. The game piece was FUEL, a 5.91 in foam ball.

The **front wheel** is the main flywheel. The **back wheel** is the smaller wheel or roller on the hood. The table is sorted by ideal ball speed.

| Team | Compression | Front wheel, ratio | Back wheel, ratio | Front speed (ft/s) | Back speed (ft/s) | Ideal ball speed (ft/s) |
|---|---|---|---|---|---|---|
| [1756 (Argos)](https://a360.co/4c8kxxw) | 1.00 in (17%)\* | 4 in, 1:1 | 2.5 in\*, 0.63:1 | 105 | 104\* | 104\* |
| [341](https://cad.onshape.com/documents/412a0db47e00e2399ebca57e/w/b607133da9f21b6baa148170/e/e3c2dacd85e82dde2bb28dd9) | 0.94 in (16%) | 4 in, 1:1 | 2 in (two rows), 1:1 | 105 | 52 | 79 |
| [4414](https://2026.team4414.com/#shooter) | 1.0 in (17%) | 3 in, 1:1 | 1 in, 0.67:1 | 102 | 51 | 76 |
| [359](https://cad.onshape.com/documents/bcc523399a3d349bc389d9d3/w/42b827539a86fd655058fc10/e/2ecfcce91fc5172e2e5ad136) | 0.75 in (13%) | 3 in, 1:1 | 1 in, 1:1 | 102 | 34 | 68 |
| [1690](https://orbit1690.onshape.com/documents/d09a47dbfc1b125f63a78ac7/w/d71d2275472653904f9b717a/e/4dd07aeb720bc59fcb0836d8) | 0.89 in (15%) | 3.95 in, 1.5:1 | 2 in, 0.97:1\* | 69 | 54\* | 61\* |
| [1706](https://cad.onshape.com/documents/23ba2ed5b3893ab97929c8b6/w/d7012e1e8978e09c9756ee4c/e/70526e43c92b434a946b53a6) | 0.62 in (11%) | 3 in, 1.09:1 | 1 in (two rows), 0.55:1\* | 72 | 48\* | 60\* |
| [971](https://frc971.onshape.com/documents/cabaa0c1c77517916df80783/w/48cb057db38a03cc202ff44e/e/96844befd4591dac162d657b) | 0.41 in (7%) | 4 in, 0.89:1 | fixed hood | 117 | 0 | 59 |
| [604](https://cad.onshape.com/documents/0baaf96036e07596972c4d48/w/7236f4fc3d9cbd0caa07ab6c/e/e54d06e7bb840dd08bd9d927) | 0.79 in (13%) | about 2.1 in, 1:1 | about 1.4 in, 0.71:1\* | 56 | 50\* | 53\* |
| [4946](https://cad.onshape.com/documents/705d953d40f0cc3373a8313b/w/deefd59a3b22618d064531b8/e/eec4de188759a18321ec20c9) | 0.51 in (9%) | 3 in, 0.75:1 | fixed hood | 105 | 0 | 52 |

\* Partly inferred, because the CAD does not show it completely.

### What the Columns Mean

- **Compression** is the ball diameter minus the gap it passes through. The percent is compression divided by ball diameter.
- **Ratio** is motor turns per wheel turn. Below 1:1, the wheel spins faster than the motor.
- **Front and back speed** are how fast the surface of each wheel moves.
- **Ideal ball speed** is the average of the front and back speeds, assuming the ball does not slip. A fixed hood does not move, so it counts as 0.

```text
Wheel RPM = Motor RPM / Ratio
Surface Speed (ft/s) = Wheel RPM × π × Wheel Diameter (in) / 720
Ideal Ball Speed = (Front Speed + Back Speed) / 2
```

To try your own numbers, use the [Calculators page](../../../../../mechanical_doc/Calculators/index.md).

---

## Argos CAD Examples

These come from the [Mechanism Library](../index.md#mechanism-library), which has every type on one page.

<MechanismLibrary type="Shooter" />

---

## Additional Resources

- **[Shooters by Type](https://www.projectb.net.au/resources/robot-mechanisms/#SH)** - This resource covers different shooter types and provides examples of how teams have used them. It includes videos and is a great reference for understanding shooter mechanics.
