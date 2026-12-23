---
sidebar_position: 7
---

# Shooters

import {
  DrumShooter,
  LinearAccelerator,
  Slingshot,
  ChooChoo,
  Dumper,
  RollerEjector,
} from '@site/src/components/Mechanisms/shooters';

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

### Drum Shooter

A drum shooter is a [hooded shooter](#hooded-shooter) with one long roller that spans much of the robot.

<DrumShooter />

**How it works:** Several lanes of game pieces feed into the same spinning drum, so the robot can launch pieces side by side.

**Pros:**
- Very high firing rate
- A heavy drum loses less speed on each shot

**Cons:**
- Needs a lot of motor power
- Usually too wide to mount on a turret, so the whole robot must aim
- Lanes can shoot slightly differently

---

### Linear Multi-Wheel Shooter

This shooter speeds up a game piece in stages along a straight path. It was widely used for flying discs in the 2013 game.

<LinearAccelerator />

**How it works:** The piece is squeezed between a straight wall and a row of wheels. Each wheel spins faster than the one before it. One wall and one row of wheels also gives a disc the spin it needs to fly straight.

**Pros:**
- Less slipping than one very fast wheel
- Flat, accurate shots
- Good for discs

**Cons:**
- Long, so it takes space
- More wheels and motors to maintain

---

### Slingshot

A slingshot stores energy in stretched elastic and throws the piece with a sliding cradle. It is close to a [puncher](#puncher), but the cradle pushes the piece the whole way instead of striking it.

<Slingshot />

**How it works:** A winch pulls the cradle back and a latch holds it. When the latch lets go, the elastic pulls the cradle forward and the piece flies out.

**Pros:**
- Powerful shot from a small motor
- Very consistent once tuned

**Cons:**
- Slow to reload
- Elastic weakens with use and must be replaced
- Dangerous when loaded: always release the energy before working on it

---

### Choo-Choo Catapult

A choo-choo is a way to pull back and release a [catapult](#catapult) with one motor that only turns one way. The name comes from its resemblance to the drive rod on a train wheel.

<ChooChoo />

**How it works:** A crank and link pull the arm back. When the crank and link line up, the arm is fully back. As the crank passes that point, a loose coupling lets it spin ahead of the motor, and the elastic throws the arm forward.

**Pros:**
- No latch or separate release
- One motor turning one way
- Can wait just before the release point, ready to fire

**Cons:**
- Same pull-back distance every time, so range is hard to change
- The free-spinning coupling takes high shock loads
- Dangerous when loaded: always release the energy before working on it

---

### Dumper

A dumper empties many game pieces at once into a low goal.

<Dumper />

**How it works:** A bucket tilts on a pivot and gravity pours the pieces out. Some designs use a conveyor floor to push them out instead.

**Pros:**
- Very simple and reliable
- Scores a full load at once
- No aiming beyond driving to the goal

**Cons:**
- Must be right next to the goal
- Cannot reach high goals without a lift
- Pieces can bounce out

---

### Roller Ejector

A roller ejector places a piece into a nearby goal at low speed. Many robots use their intake rollers for this.

<RollerEjector />

**How it works:** Two rollers hold the piece still. When the robot is lined up, both rollers turn together and push the piece out. It is like [opposing wheels](#opposing-wheels) running slowly.

**Pros:**
- Can share the same rollers as the intake
- Gentle and accurate up close
- No time needed to spin up

**Cons:**
- Very short range
- Needs good alignment with the goal

---

## Additional Resources

- **[Shooters by Type](https://www.projectb.net.au/resources/robot-mechanisms/#SH)** - This resource covers different shooter types and provides examples of how teams have used them. It includes videos and is a great reference for understanding shooter mechanics.
