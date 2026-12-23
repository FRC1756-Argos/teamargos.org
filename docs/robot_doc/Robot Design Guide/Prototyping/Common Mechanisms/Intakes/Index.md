---
sidebar_position: 4
---

# Intakes

import HorizontalRollerIntakes from './Horizontal Roller Intakes.png'
import VerticalWheelIntakes from './Vertical Wheel Intakes.png'
import GripperClay from './Gripper_Clay.png'
import ActivePinchingIntakes from './Active Pinching Intakes.png'
import FunnelIntakes from './Funnel Intakes.png'
import {
  PivotIntake,
  FourBarIntake,
  LinearIntake,
  UnderBumperIntake,
  RollerClaw,
  ExpandingGripper,
  HookAndLoopGrabber,
  ScoopIntake,
} from '@site/src/components/Mechanisms/intakes';

## What is an Intake?
An intake is a mechanism on your FRC robot designed to collect and control game pieces from the field, either from the floor or a human player station. It's typically the first point of contact between your robot and the game objects you need to manipulate. A well-designed intake is crucial for competitive success because it directly affects how quickly and reliably your robot can acquire game pieces.

**Key Functions of an Intake:**
- **Acquisition** - Grabbing or collecting game pieces from the field
- **Control** - Maintaining possession of game pieces while moving
- **Feeding** - Transferring game pieces to other mechanisms (shooters, arms, etc.)
- **Ejection** - Releasing game pieces when needed

**Important Considerations:**
- **Intakes must not jam** - If jams occur, there must be a quick and easy way to clear them
- **Wider is usually better** - Wider intakes provide a larger target area and are more forgiving
- **"Touch it, own it"** - The intake should acquire the game piece the instant it makes contact
- **No special operator actions required** - Intakes should work automatically without complex button sequences or precise driver control
- **Reliability is critical** - Intakes must be robust and not break under normal use or defensive contact

---

## Common FRC Intake Types

### Horizontal Roller Intakes

**Description:** Horizontal rollers or wheels that spin to pull the game piece into the robot.

**Best for:** Balls, cylinders, and round game pieces

<img src={HorizontalRollerIntakes} width="400"/>

<iframe width="560" height="315" src="https://www.youtube.com/embed/ISnO6BCw4w4?start=8&mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Pros:**
- Excellent grip
- Can be large 
- Simple to build and maintain
- Can intake at various angles
- Works well with compression

**Cons:**
- May struggle with irregular shapes
- Rollers can wear out over time
- Requires proper compression tuning

**Note:** When compression is applied to the game piece, roller intakes can struggle to effectively funnel or guide the piece into the desired position

---

### Vertical Wheel Intakes

**Description:** Vertical wheels that spin on each side of the intake, used to pull the game element into the robot. Similar to a claw mechanism but with spinning wheels that actively grip and draw in game pieces.

**Best for:** Large Balls, cubes, weird shaped objects

<img src={VerticalWheelIntakes} width="400"/>

<iframe width="560" height="315" src="https://www.youtube.com/embed/YMa69eiFIXc?mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<iframe width="560" height="315" src="https://www.youtube.com/embed/oRwvQ2D_B-c?start=53" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Pros:**
- Grabs vertical walls well
- Easy to prototype and adjust
- Funnels game element horizontally well

**Cons:**
- Can kick the game element away if not properly aligned
- Needs precise alignment to effectively capture game pieces
- Does not contain the game element in the vertical direction

---

### Claw/Gripper Intakes

**Description:** Mechanical grippers that close around game pieces using motors or pneumatics to create a secure hold.

**Best for:** Cubes, cones, irregular shapes

<img src={GripperClay} width="400"/>

<iframe width="560" height="315" src="https://www.youtube.com/embed/zxrDBtS2Tnk?mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Pros:**
- Secure hold on game pieces
- Works with irregular shapes

**Cons:**
- Slower cycle time (open/close)
- Requires precise alignment
- Does not actively pull the game element in
 

---

### Suction Intakes

**Description:** Uses vacuum or suction cups to pick up game pieces by creating negative pressure that holds them against the intake surface.

<iframe width="560" height="315" src="https://www.youtube.com/embed/c7kj6AcPOKI?mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Pros:**
- Can pick up from various angles
- Secure hold once suction is established
- Can hold irregular objects
- Can handle multiple different objects
- 

**Cons:**
- Limited to specific game piece types and surfaces
- Requires consistent vacuum
- Can lose suction if surface is dirty or irregular
- May struggle with heavy or textured game pieces

---

### Active Pinching Intakes

**Description:** Uses one or two horizontal rollers that actively pull game pieces in by creating pinching action, either between two counter-rotating wheels or between a wheel and a surface.

**Best for:** Compressible game elements, balls, cylinders, or edges on objects

<img src={ActivePinchingIntakes} width="400"/>

<iframe width="560" height="315" src="https://www.youtube.com/embed/EVxz7j82Cp4?start=278&mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Pros:**
- Actively pulls game pieces into the robot
- Simple and reliable mechanism

**Cons:**
- May require precise wheel spacing
- Can be affected by floor conditions
- Usually only handles 1 game element at a time
- Does not center object horizontally well

---

### Funnel Intakes

**Description:** Wide-mouthed funnel-shaped mechanisms that guide game pieces from the human player station into the robot, often combined with other intake types for smooth transfer.

<img src={FunnelIntakes} width="400"/>

<iframe width="560" height="315" src="https://www.youtube.com/embed/EXoaH1PdRsM?mute=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Pros:**
- Wide target area for human players
- Guides game pieces reliably into position
- Simple and effective for station pickup

**Cons:**
- Limited to human player station use
- Requires precise positioning relative to station
- Dependent on human player accuracy
- Usually slow due to relying on gravity
- Game pieces may bounce or move unpredictably since there's no active pulling mechanism

---

### Pivoting Over-the-Bumper Intakes

**Description:** An arm swings one or more rollers out over the bumper and down to the floor. The spinning roller pulls the game piece against the bumper, up, and into the robot. It then folds back inside the frame. Teams often call this a slapdown intake.

**Best for:** Balls and other pieces picked up from the floor

<PivotIntake />

**Pros:**
- Can be as wide as the robot
- Simple: one pivot and one set of rollers
- Folds inside the frame for protection

**Cons:**
- Exposed to hits while deployed
- Needs a strong pivot and a little flex to survive collisions
- Pieces must clear the bumper

---

### Four Bar Over-the-Bumper Intakes

**Description:** Works like a pivoting intake, but two links carry the rollers instead of one arm. The links control the path and angle of the rollers, so the intake can clear the bumper and still fold into a small space. See [4 Bar Linkage](../Lifts/#4-bar-linkage) for how the linkage works.

**Best for:** Robots where a single pivot cannot reach the floor and also fit inside the frame

<FourBarIntake />

**Pros:**
- Controls the roller angle through the whole motion
- Can fold into tight spaces

**Cons:**
- More pivots to build and maintain
- Joint slop adds up at the rollers
- Takes careful CAD work to get the path right

---

### Linear Extending Intakes

**Description:** The whole roller assembly slides straight out over the bumper on rails, usually driven by a [rack and pinion](../Lifts/#rack-and-pinion-arm), and slides back in to stow.

**Best for:** Robots with a large hopper that can grow along with the intake

<LinearIntake />

**Pros:**
- Can expand the storage space as it extends
- Smooth, predictable path
- Does not swing up through the robot's space

**Cons:**
- Side hits can bend or jam the slides
- Both sides must move together or the slide binds
- Heavier than a simple pivot

---

### Under-the-Bumper Intakes

**Description:** Rollers fixed inside the frame grab low game pieces as they pass under the bumper, then pull them up a ramp. Nothing leaves the frame.

**Best for:** Flat, low pieces such as rings

<UnderBumperIntake />

**Pros:**
- Very well protected
- No deployment, so it is always ready
- Few moving parts

**Cons:**
- Only works when the piece fits under the bumper
- Uses space low in the robot
- Jams can be hard to reach

---

### Roller Claws

**Description:** Combines a claw with powered wheels. The jaws close around the game piece while the wheels pull it in. Reversing the wheels spits it out.

**Best for:** Cubes, cones, tubes and large balls

<RollerClaw />

**Pros:**
- Pulls the piece in and also grips it
- More forgiving than a plain claw
- Ejects without opening the jaws

**Cons:**
- Needs power for both the jaws and the wheels
- Extra weight at the end of an arm
- Usually holds one piece at a time

---

### Expanding Grippers

**Description:** Fingers enter a hole in the game piece, then spread apart to grip it from the inside.

**Best for:** Rings, inner tubes, and panels or crates with an opening

<ExpandingGripper />

**Pros:**
- Fast and light
- Leaves the outside of the piece clear for scoring
- Centers the piece on the gripper

**Cons:**
- Needs a hole or opening to grab
- Requires good alignment
- Does not pull the piece in

---

### Hook-and-Loop Grabbers

**Description:** Pads of hook material press against a game piece covered in loop material and stick to it. To score, small pistons push the piece off while the pads pull away. Many teams did this with the hatch panels in the 2019 game.

**Best for:** Flat panels made with loop material

<HookAndLoopGrabber />

**Pros:**
- Extremely simple and light
- Grabs the instant it touches

**Cons:**
- Only works with matching game piece material
- Pads wear out and must be replaced
- Holds poorly if the piece is hit from the side

---

### Scoop Intakes

**Description:** A tray slides under the game piece, then tilts up so the piece rolls back and is carried.

**Best for:** Balls and pieces that slide or roll easily

<ScoopIntake />

**Pros:**
- Very simple, with one moving part
- Can carry several pieces at once

**Cons:**
- No active grip, so pieces can bounce out
- Often needs a wall to push pieces against
- Slow compared to rollers

---

## Additional Resources

- **[Intake by Game Piece](https://www.projectb.net.au/resources/robot-mechanisms/#IT)** - This resource goes over different game pieces and how they have been picked up, including videos of them in action. It's a great reference for seeing real-world examples of intake concepts.