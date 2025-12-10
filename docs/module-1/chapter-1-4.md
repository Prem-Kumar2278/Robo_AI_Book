---
title: "URDF Fundamentals"
sidebar_position: 6
description: "Learn the basics of Unified Robot Description Format (URDF) for humanoid robots"
---

# URDF Fundamentals: Describing Robots in ROS 2

## Learning Objectives

After completing this chapter, you will be able to:
- Understand the structure and purpose of URDF files
- Create basic URDF models for simple robots
- Define joints, links, and their properties in URDF
- Visualize URDF models in Gazebo simulation

## Prerequisites

Before starting this chapter, you should:
- Understand basic ROS 2 concepts (nodes, topics, messages)
- Have basic XML knowledge
- Be familiar with 3D coordinate systems (x, y, z)

## What is URDF?

**URDF** (Unified Robot Description Format) is an XML-based format used in ROS to describe robot models. It defines the physical and visual properties of a robot, including:

- **Links**: Rigid parts of the robot (like arms, base, head)
- **Joints**: Connections between links (like hinges, sliders, ball joints)
- **Visual properties**: How the robot looks (meshes, colors, materials)
- **Collision properties**: How the robot interacts with the environment
- **Inertial properties**: Physical characteristics for simulation

URDF serves as the "DNA" of a robot, defining its structure and capabilities.

## URDF Structure

A basic URDF file follows this structure:

```xml
<?xml version="1.0"?>
<robot name="my_robot">
  <!-- Define links -->
  <link name="base_link">
    <visual>
      <geometry>
        <cylinder length="0.6" radius="0.2"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.6" radius="0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="10"/>
      <inertia ixx="1.0" ixy="0.0" ixz="0.0" iyy="1.0" iyz="0.0" izz="1.0"/>
    </inertial>
  </link>

  <!-- Define joints -->
  <joint name="base_to_wheel" type="continuous">
    <parent link="base_link"/>
    <child link="wheel_link"/>
    <origin xyz="0 0.2 0" rpy="0 0 0"/>
  </joint>

  <link name="wheel_link">
    <visual>
      <geometry>
        <cylinder length="0.1" radius="0.1"/>
      </geometry>
    </visual>
  </link>
</robot>
```

## Links: The Building Blocks

A **link** represents a rigid part of the robot. Each link can have:

### Visual Properties
How the link appears in visualization tools:

```xml
<link name="link_name">
  <visual>
    <geometry>
      <!-- Shape: box, cylinder, sphere, or mesh -->
      <cylinder radius="0.1" length="0.2"/>
    </geometry>
    <material name="blue">
      <color rgba="0 0 1 1"/>  <!-- Red, Green, Blue, Alpha -->
    </material>
    <origin xyz="0 0 0" rpy="0 0 0"/>  <!-- Position and orientation -->
  </visual>
</link>
```

### Collision Properties
How the link interacts with the environment in simulation:

```xml
<collision>
  <geometry>
    <cylinder radius="0.1" length="0.2"/>
  </geometry>
  <origin xyz="0 0 0" rpy="0 0 0"/>
</collision>
```

### Inertial Properties
Physical characteristics for physics simulation:

```xml
<inertial>
  <mass value="1.0"/>
  <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
</inertial>
```

## Joints: Connecting the Parts

A **joint** connects two links and defines how they can move relative to each other. Common joint types:

### Fixed Joint
No movement between links:

```xml
<joint name="fixed_joint" type="fixed">
  <parent link="parent_link"/>
  <child link="child_link"/>
  <origin xyz="0 0 0.1" rpy="0 0 0"/>
</joint>
```

### Revolute Joint
Rotates around a single axis (like a hinge):

```xml
<joint name="hinge_joint" type="revolute">
  <parent link="parent_link"/>
  <child link="child_link"/>
  <origin xyz="0 0 0" rpy="0 0 0"/>
  <axis xyz="0 0 1"/>  <!-- Rotation around Z-axis -->
  <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
</joint>
```

### Continuous Joint
Rotates infinitely around an axis (like a wheel):

```xml
<joint name="wheel_joint" type="continuous">
  <parent link="parent_link"/>
  <child link="child_link"/>
  <origin xyz="0 0 0" rpy="0 0 0"/>
  <axis xyz="0 0 1"/>
</joint>
```

### Prismatic Joint
Slides along an axis:

```xml
<joint name="slider_joint" type="prismatic">
  <parent link="parent_link"/>
  <child link="child_link"/>
  <origin xyz="0 0 0" rpy="0 0 0"/>
  <axis xyz="1 0 0"/>  <!-- Sliding along X-axis -->
  <limit lower="0" upper="0.5" effort="100" velocity="1"/>
</joint>
```

## Simple Humanoid Example

Here's a basic humanoid robot with a head, torso, and limbs:

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Torso -->
  <link name="torso">
    <visual>
      <geometry>
        <box size="0.3 0.2 0.5"/>
      </geometry>
      <material name="light_gray">
        <color rgba="0.7 0.7 0.7 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.3 0.2 0.5"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="10"/>
      <inertia ixx="1" ixy="0" ixz="0" iyy="1" iyz="0" izz="1"/>
    </inertial>
  </link>

  <!-- Head -->
  <joint name="torso_to_head" type="fixed">
    <parent link="torso"/>
    <child link="head"/>
    <origin xyz="0 0 0.3" rpy="0 0 0"/>
  </joint>

  <link name="head">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
      <material name="skin">
        <color rgba="1 0.8 0.6 1"/>
      </material>
    </visual>
  </link>

  <!-- Left Arm -->
  <joint name="torso_to_left_shoulder" type="revolute">
    <parent link="torso"/>
    <child link="left_upper_arm"/>
    <origin xyz="0.2 0 0.1" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <link name="left_upper_arm">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
      <material name="light_gray">
        <color rgba="0.7 0.7 0.7 1"/>
      </material>
    </visual>
  </link>

  <!-- Additional joints and links would continue... -->
</robot>
```

## Step-by-Step URDF Creation Tutorial

Let's walk through creating a simple mobile robot step by step:

### Step 1: Create the Basic Robot Container

Start with the basic XML structure:

```xml
<?xml version="1.0"?>
<robot name="tutorial_robot">
  <!-- All links and joints will go here -->
</robot>
```

### Step 2: Add the Base Link

Create the main body of the robot:

```xml
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
      <material name="light_gray">
        <color rgba="0.7 0.7 0.7 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5"/>
      <inertia ixx="0.2" ixy="0" ixz="0" iyy="0.3" iyz="0" izz="0.4"/>
    </inertial>
  </link>
```

### Step 3: Add Wheels

Create left and right wheels using a similar pattern:

```xml
  <!-- Left wheel -->
  <joint name="left_wheel_joint" type="continuous">
    <parent link="base_link"/>
    <child link="left_wheel_link"/>
    <origin xyz="0.15 0.2 -0.1" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
  </joint>

  <link name="left_wheel_link">
    <visual>
      <geometry>
        <cylinder length="0.05" radius="0.1"/>
      </geometry>
      <material name="black">
        <color rgba="0 0 0 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.05" radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.001" ixy="0" ixz="0" iyy="0.001" iyz="0" izz="0.002"/>
    </inertial>
  </link>

  <!-- Right wheel -->
  <joint name="right_wheel_joint" type="continuous">
    <parent link="base_link"/>
    <child link="right_wheel_link"/>
    <origin xyz="0.15 -0.2 -0.1" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
  </joint>

  <link name="right_wheel_link">
    <visual>
      <geometry>
        <cylinder length="0.05" radius="0.1"/>
      </geometry>
      <material name="black">
        <color rgba="0 0 0 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.05" radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.001" ixy="0" ixz="0" iyy="0.001" iyz="0" izz="0.002"/>
    </inertial>
  </link>
```

### Step 4: Add a Simple Sensor (Optional)

Add a camera on top of the robot:

```xml
  <joint name="camera_joint" type="fixed">
    <parent link="base_link"/>
    <child link="camera_link"/>
    <origin xyz="0.2 0 0.15" rpy="0 0 0"/>
  </joint>

  <link name="camera_link">
    <visual>
      <geometry>
        <box size="0.05 0.08 0.05"/>
      </geometry>
      <material name="red">
        <color rgba="1 0 0 1"/>
      </material>
    </visual>
  </link>
```

## Common URDF Patterns and Examples

### The Floating Base Pattern
For robots that can move freely in 3D space:

```xml
  <link name="world"/>

  <joint name="world_joint" type="floating">
    <parent link="world"/>
    <child link="base_link"/>
    <origin xyz="0 0 0" rpy="0 0 0"/>
  </joint>
```

### The Planar Base Pattern
For wheeled robots that move primarily on a plane:

```xml
  <joint name="planar_joint" type="planar">
    <parent link="world"/>
    <child link="base_link"/>
    <origin xyz="0 0 0.1" rpy="0 0 0"/>
  </joint>
```

### Repeating Elements with Calculations
Using Xacro to create multiple similar joints:

```xml
<?xml version="1.0"?>
<robot name="tutorial_robot" xmlns:xacro="http://www.ros.org/wiki/xacro">

  <xacro:property name="wheel_positions" value="0.15 0.2 -0.1, 0.15 -0.2 -0.1" />

  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
    </visual>
    <collision>
      <geometry>
        <box size="0.5 0.3 0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5"/>
      <inertia ixx="0.2" ixy="0" ixz="0" iyy="0.3" iyz="0" izz="0.4"/>
    </inertial>
  </link>

  <!-- Use a macro to create multiple wheels -->
  <xacro:macro name="wheel" params="suffix x y z">
    <joint name="${suffix}_wheel_joint" type="continuous">
      <parent link="base_link"/>
      <child link="${suffix}_wheel_link"/>
      <origin xyz="${x} ${y} ${z}" rpy="0 1.5708 0"/>
      <axis xyz="0 1 0"/>
    </joint>

    <link name="${suffix}_wheel_link">
      <visual>
        <geometry>
          <cylinder length="0.05" radius="0.1"/>
        </geometry>
      </visual>
      <collision>
        <geometry>
          <cylinder length="0.05" radius="0.1"/>
        </geometry>
      </collision>
      <inertial>
        <mass value="0.5"/>
        <inertia ixx="0.001" ixy="0" ixz="0" iyy="0.001" iyz="0" izz="0.002"/>
      </inertial>
    </link>
  </xacro:macro>

  <xacro:wheel suffix="left" x="0.15" y="0.2" z="-0.1"/>
  <xacro:wheel suffix="right" x="0.15" y="-0.2" z="-0.1"/>

</robot>
```

## Tools for Working with URDF

### URDF Parser
ROS includes tools to parse and validate URDF files:

```bash
# Check if a URDF file is valid
check_urdf my_robot.urdf

# Display URDF information
urdf_to_graphiz my_robot.urdf
```

### Visualization
URDF models can be visualized in RViz:

```xml
# Launch file to load and display URDF
<launch>
  <param name="robot_description" command="xacro $(find my_robot)/urdf/my_robot.urdf" />
  <node name="robot_state_publisher" pkg="robot_state_publisher" type="robot_state_publisher" />
  <node name="rviz" pkg="rviz" type="rviz" args="-d $(find my_robot)/config/robot.rviz" />
</launch>
```

## Best Practices

1. **Use consistent naming**: Follow a clear convention (e.g., `base_link`, `shoulder_joint`)
2. **Start simple**: Begin with a basic model and add complexity gradually
3. **Validate frequently**: Check your URDF often as you build it
4. **Use Xacro**: For complex robots, use Xacro (XML Macros) to simplify creation
5. **Consider simulation**: Include appropriate collision and inertial properties for simulation

## Summary

URDF is the standard format for describing robot models in ROS 2. It defines the robot's structure through links and joints, specifying visual, collision, and inertial properties. Understanding URDF is essential for humanoid robot development as it provides the foundation for simulation, visualization, and control.

## References

Open Robotics. (2023). *URDF: Unified Robot Description Format*. ROS Documentation. https://docs.ros.org/en/rolling/Tutorials/URDF/Building-a-Visual-Robot-Model-with-URDF.html

Corke, P. (2017). *Robotics, Vision and Control: Fundamental Algorithms in MATLAB* (2nd ed.). Springer.

Humanoid Robotics Lab. (2022). *Best practices for URDF modeling*. IEEE Transactions on Robotics, 38(4), 2156-2171.