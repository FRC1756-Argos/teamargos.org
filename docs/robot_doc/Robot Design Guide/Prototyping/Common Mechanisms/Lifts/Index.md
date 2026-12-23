---
sidebar_position: 6
---

# Lifts

import {
  ScissorLift,
  DoubleReverseFourBar,
  SixBar,
  LeadScrew,
  ElevatorArm,
  Wrist,
  DifferentialWrist,
} from '@site/src/components/Mechanisms/lifts';

## What is a Lift?

In almost every robotics competition, you will likely need to lift something—whether it's a game piece, a mechanism, or even your entire robot. Lifts are the mechanisms designed to provide this vertical motion. The choice of lift depends heavily on the game requirements, such as how high you need to reach, how heavy the object is, and what kind of reach or extension is needed.

---

## Common Lift Types

### Arm

An arm is one of the simplest ways to lift an object off the ground. It typically consists of a beam that rotates around a pivot point.

#### Single Degree of Freedom Arm

A single degree of freedom arm is the most basic arm design, consisting of a single pivot point with one rotating beam. This is essentially a lever that rotates around a fixed axis to lift or lower game pieces.

<iframe width="315" height="560" src="https://www.youtube.com/embed/maZZ-Y68PqI" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### 4 Bar Linkage

A 4 bar linkage uses four bars connected by pivots. With careful design, you can control the end effector's orientation throughout the entire motion, making it ideal for keeping game pieces at the desired angle while lifting.

<iframe width="315" height="560" src="https://www.youtube.com/embed/NBNAvmHImek" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Design Tutorial:** [How to Design a 4 Bar Linkage](https://www.youtube.com/watch?v=ivTPfBbzDLY)

#### Virtual 4 Bar

A virtual 4 bar is a mechanical design that uses cables, chains, or belts and a system of sprockets or pulleys to replicate the motion of a traditional four-bar linkage. Instead of rigid bars connecting the pivots, the motion is controlled through the mechanical advantage of the cable/chain system.

<iframe width="315" height="560" src="https://www.youtube.com/embed/6r5TMeHuPN4" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**How Virtual 4 Bars Work:** [Virtual 4 Bar Mechanism Explained](https://www.youtube.com/watch?v=C8Za5GKdSUA)

#### Multi Degree of Freedom Arm

A multi degree of freedom arm consists of multiple joints that can rotate independently, allowing the arm to reach a wide variety of positions and orientations in 3D space. Think of it like a human arm with a shoulder, elbow, and wrist—each joint adds another "degree of freedom" to the system.

<iframe width="315" height="560" src="https://www.youtube.com/embed/a8dcLYsnQic" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

:::caution[Programming & Mechanical Challenge]
Multi degree of freedom arms are **very programming intensive** and **mechanically complex**. They require sophisticated control algorithms to coordinate multiple joints simultaneously and achieve smooth, predictable motion. The mechanical design must also account for multiple pivot points, bearings, and structural stability throughout the range of motion. Teams should carefully consider whether their programming and mechanical resources and game strategy justify this complexity.
:::

---

### Elevator

Elevators are systems created to move things in a vertical direction. They are generally made with multiple frames (stages) that slide within each other to extend upwards.

#### Single Stage

A single stage elevator has only one moving stage that extends vertically. This is the simplest elevator design and is ideal when you don't need a lot of vertical reach.

<iframe width="315" height="560" src="https://www.youtube.com/embed/eeIObPE4gkM" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### Multi Stage

A multi stage elevator has multiple stages that slide within each other to achieve greater extension heights. Common configurations include 2-stage and 3-stage elevators, which can reach significantly higher than single stage designs.
##### Cascading Rigged Elevator
<iframe width="315" height="560" src="https://www.youtube.com/embed/gC96vJnl3xk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

##### Continuous Rigged Elevator

<iframe width="315" height="560" src="https://www.youtube.com/embed/QOPb_ahDy3Y" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### How to Rig a Cascading or Continuous Elevator

**Tutorial:** [Elevator Rigging Guide](https://www.youtube.com/watch?v=EutYFEO6Rvw&t=181s)

---

### Linear Extension

Linear extensions are mechanisms that extend in a straight line. An elevator is a specific type of linear extension, but this category also includes other designs.

#### Telescoping Arm

A telescoping arm consists of nested tubes or channels that slide within each other to extend and retract in a straight line. This design allows for compact storage while providing significant reach when extended.

<iframe width="315" height="560" src="https://www.youtube.com/embed/5Yd4HnqIEbs" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### Rack and Pinion Arm

A rack and pinion arm uses a gear (pinion) that rotates and meshes with a linear toothed bar (rack) to create linear extension. When the pinion rotates, it drives the rack in a straight line, providing precise and powerful linear motion.

<iframe width="560" height="315" src="https://www.youtube.com/embed/WtYIh-KXHNc" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

#### Ball Screw

A ball screw converts rotational motion into linear motion using a threaded shaft and a nut with recirculating ball bearings. This mechanism provides very smooth, precise, and efficient linear extension with minimal friction and high load capacity. Because friction is so low, ball screws can usually be back driven, meaning the load can push the screw backward when the motor is off. Use a brake or keep the motor powered to hold a position. If you need a screw that holds by itself, see [Lead Screw](#lead-screw).

<iframe width="560" height="315" src="https://www.youtube.com/embed/VhLPZ1cpXkA" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Example of Ball Screw and Rack and Pinion:**

<iframe width="560" height="315" src="https://www.youtube.com/embed/EVxz7j82Cp4?start=304" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

---

### Arm + Pivot (Pink Arm)

This configuration takes a telescoping arm and combines it with a pivot point to achieve a specific range of motion that neither could achieve alone.

<iframe width="560" height="315" src="https://www.youtube.com/embed/kfg6I2UIN_Q?start=17" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

**Notes:**
- **Versatility:** Allows for unique movement possibilities.
- **Complexity:** High software and engineering complexity due to combining two systems.
- **History:** Often referred to as a "Pink Arm" after FRC Team 233 (The Pink Team) who popularized this style.

---

### Scissor Lift

A scissor lift is a stack of crossed bars that folds very flat and extends very high.

<ScissorLift />

**How it works:** The bars are joined in X shapes. An actuator pulls the bottom ends together, which makes every X taller at the same time.

**Pros:**
- Very large height change from a small package
- Platform stays level

**Cons:**
- Needs the most force at the bottom, where the bars are nearly flat
- Many joints, and looseness in each one makes the top wobble
- Heavy for the height it gives, so most FRC teams choose an elevator instead

---

### Double Reverse 4 Bar

A double reverse 4 bar, or DR4B, stacks two [4 bar linkages](#4-bar-linkage) that swing in opposite directions.

<DoubleReverseFourBar />

**How it works:** The lower linkage swings one way while the upper linkage swings the other. Gears on the middle link make both move by the same angle, so the sideways motions cancel and the end effector goes straight up.

**Pros:**
- Lifts straight up like an elevator
- Folds down compactly
- Keeps the game piece level

**Cons:**
- Heavy arms moving high on the robot
- Many pivots that must be stiff
- More common in VEX and FTC than in FRC

---

### 6 Bar Linkage

A 6 bar linkage extends a [4 bar linkage](#4-bar-linkage) with a second section to reach farther.

<SixBar />

**How it works:** One of the arms continues past the middle link and becomes part of a second parallelogram. The end effector stays level but reaches higher than a 4 bar of the same folded size.

**Pros:**
- More reach than a 4 bar
- Keeps the end effector level
- Still driven from one pivot

**Cons:**
- More joints and more flex
- The long arm needs a lot of torque
- Swings outward in the middle of its motion

---

### Lead Screw

A lead screw turns rotation into slow, strong straight-line motion. It looks like a [ball screw](#ball-screw) but the nut slides directly on the threads.

<LeadScrew />

**How it works:** A motor turns the threaded rod. Guide rails stop the nut from spinning, so it travels along the rod with the load.

**Pros:**
- Very high force from a small motor
- Most lead screws hold their position with the motor off
- Cheap and simple

**Cons:**
- Slow
- Friction wastes a lot of the motor's power
- Long screws can bend or whip at high speed

---

### Elevator + Arm

This common combination mounts a rotating arm on an elevator carriage.

<ElevatorArm />

**How it works:** The elevator sets the height and the arm sets the reach and angle. The arm can also swing through to the other side of the robot on some designs.

**Pros:**
- Reaches many heights and angles
- Each part is simple to control alone
- Can pick up low and score high

**Cons:**
- The software must stop the arm from hitting the robot or the floor
- Weight on the carriage slows the elevator
- Raises the robot's center of gravity

---

### Wrist

A wrist is a powered joint at the end of an arm or elevator that aims the end effector.

<Wrist />

**How it works:** As the arm rises, the wrist turns the other way to keep the game piece level. It then tilts to line up with the goal.

**Pros:**
- Separates the angle of the piece from the angle of the arm
- Allows different pickup and scoring angles

**Cons:**
- Adds weight at the end of the arm, where it matters most
- Wires must bend with the joint
- One more motor and sensor

---

### Differential Wrist

A differential wrist gives two motions, pitch and roll, from two motors that both help with each motion.

<DifferentialWrist />

**How it works:** Each motor turns a bevel gear, and both mesh with one output gear. When the inputs turn the same way, the whole wrist pitches. When they turn opposite ways, the output gear spins and the wrist rolls.

**Pros:**
- Two kinds of motion in a small space
- Both motors share the load
- Motors can be mounted farther back

**Cons:**
- Harder to build and assemble
- Gear looseness affects both motions
- The code must combine two motor positions

---

## Additional Resources

- **[Lifts by Type](https://www.projectb.net.au/resources/robot-mechanisms/#LI)** - This resource covers different lift types and provides examples of how teams have used them. It includes videos and is a great reference for understanding the mechanics of lifting.
