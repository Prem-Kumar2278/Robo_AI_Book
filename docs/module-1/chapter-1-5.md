---
title: "Advanced URDF Modeling"
sidebar_position: 7
description: "Learn advanced techniques for building complex URDF models for humanoid robots"
---

# Robot Bodies: Making Human-like Robots

## What You'll Learn

After this chapter, you will learn to:
- Build human-like robots
- Use shortcuts to make work easier
- Make robots walk
- Add sensors

## Before You Start

Before this chapter, know:
- Basic URDF
- 3D positions
- XML basics

## Making Human-like Robots

Robots that look like people have heads, bodies, arms, and legs.

Main parts:
- **Body**: Main robot part
- **Head**: On top, can move
- **Arms**: Have shoulders, elbows
- **Legs**: Have hips, knees

Here's a simple human-like robot:

```xml
<?xml version="1.0"?>
<robot name="advanced_humanoid" xmlns:xacro="http://www.ros.org/wiki/xacro">

  <!-- Include common properties -->
  <xacro:include filename="$(find my_robot_description)/urdf/materials.urdf.xacro" />
  <xacro:include filename="$(find my_robot_description)/urdf/transmission_macros.urdf.xacro" />

  <!-- Base properties -->
  <xacro:property name="M_PI" value="3.1415926535897931" />
  <xacro:property name="base_mass" value="10" />
  <xacro:property name="link_radius" value="0.05" />

  <!-- Body -->
  <link name="base_link">
    <visual>
      <origin xyz="0 0 0.15" rpy="0 0 0"/>
      <geometry>
        <box size="0.2 0.3 0.3"/>
      </geometry>
      <material name="light_gray"/>
    </visual>
    <collision>
      <origin xyz="0 0 0.15" rpy="0 0 0"/>
      <geometry>
        <box size="0.2 0.3 0.3"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="${base_mass}"/>
      <origin xyz="0 0 0.15" rpy="0 0 0"/>
      <inertia ixx="0.15" ixy="0" ixz="0" iyy="0.15" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Head with neck -->
  <joint name="neck_joint" type="revolute">
    <parent link="base_link"/>
    <child link="head_link"/>
    <origin xyz="0 0 0.3" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="${-M_PI/2}" upper="${M_PI/2}" effort="10" velocity="${M_PI/2}"/>
    <dynamics damping="0.5" friction="0"/>
  </joint>

  <link name="head_link">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
      <material name="skin_color"/>
    </visual>
    <collision>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="2"/>
      <inertia ixx="0.004" ixy="0" ixz="0" iyy="0.004" iyz="0" izz="0.004"/>
    </inertial>
  </link>

  <!-- Left arm -->
  <joint name="left_shoulder_joint" type="revolute">
    <parent link="base_link"/>
    <child link="left_upper_arm_link"/>
    <origin xyz="0.15 0.1 0.15" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="${-M_PI/2}" upper="${M_PI/2}" effort="50" velocity="${M_PI/2}"/>
    <dynamics damping="1.0" friction="0.1"/>
  </joint>

  <link name="left_upper_arm_link">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="${link_radius}"/>
      </geometry>
      <material name="light_gray"/>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.3" radius="${link_radius}"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.5"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.001"/>
    </inertial>
  </link>

  <joint name="left_elbow_joint" type="revolute">
    <parent link="left_upper_arm_link"/>
    <child link="left_lower_arm_link"/>
    <origin xyz="0 0 -0.3" rpy="0 0 0"/>
    <axis xyz="1 0 0"/>
    <limit lower="0" upper="${M_PI/2}" effort="30" velocity="${M_PI/2}"/>
  </joint>

  <link name="left_lower_arm_link">
    <visual>
      <geometry>
        <cylinder length="0.25" radius="${link_radius}"/>
      </geometry>
      <material name="light_gray"/>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.25" radius="${link_radius}"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.005" ixy="0" ixz="0" iyy="0.005" iyz="0" izz="0.0005"/>
    </inertial>
  </link>

  <!-- Right arm (same as left) -->
  <joint name="right_shoulder_joint" type="revolute">
    <parent link="base_link"/>
    <child link="right_upper_arm_link"/>
    <origin xyz="0.15 -0.1 0.15" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="${-M_PI/2}" upper="${M_PI/2}" effort="50" velocity="${M_PI/2}"/>
    <dynamics damping="1.0" friction="0.1"/>
  </joint>

  <link name="right_upper_arm_link">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="${link_radius}"/>
      </geometry>
      <material name="light_gray"/>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.3" radius="${link_radius}"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.5"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.001"/>
    </inertial>
  </link>

  <!-- Left leg -->
  <joint name="left_hip_joint" type="revolute">
    <parent link="base_link"/>
    <child link="left_upper_leg_link"/>
    <origin xyz="-0.05 0.08 0" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="${-M_PI/4}" upper="${M_PI/4}" effort="100" velocity="${M_PI/2}"/>
  </joint>

  <link name="left_upper_leg_link">
    <visual>
      <geometry>
        <cylinder length="0.4" radius="${link_radius}"/>
      </geometry>
      <material name="light_gray"/>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.4" radius="${link_radius}"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="2"/>
      <inertia ixx="0.027" ixy="0" ixz="0" iyy="0.027" iyz="0" izz="0.001"/>
    </inertial>
  </link>

  <joint name="left_knee_joint" type="revolute">
    <parent link="left_upper_leg_link"/>
    <child link="left_lower_leg_link"/>
    <origin xyz="0 0 -0.4" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="0" upper="${M_PI/2}" effort="100" velocity="${M_PI/2}"/>
  </joint>

  <link name="left_lower_leg_link">
    <visual>
      <geometry>
        <cylinder length="0.4" radius="${link_radius}"/>
      </geometry>
      <material name="light_gray"/>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.4" radius="${link_radius}"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.5"/>
      <inertia ixx="0.02" ixy="0" ixz="0" iyy="0.02" iyz="0" izz="0.001"/>
    </inertial>
  </link>

  <joint name="left_ankle_joint" type="revolute">
    <parent link="left_lower_leg_link"/>
    <child link="left_foot_link"/>
    <origin xyz="0 0 -0.4" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="${-M_PI/6}" upper="${M_PI/6}" effort="50" velocity="${M_PI/2}"/>
  </joint>

  <link name="left_foot_link">
    <visual>
      <geometry>
        <box size="0.15 0.1 0.05"/>
      </geometry>
      <material name="black"/>
    </visual>
    <collision>
      <geometry>
        <box size="0.15 0.1 0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.0004" ixy="0" ixz="0" iyy="0.0006" iyz="0" izz="0.0008"/>
    </inertial>
  </link>
</robot>
```

## Using Xacro

Xacro makes complex URDF models easier. You can make one part and use it many times.

### Setting Values
```xml
<xacro:property name="M_PI" value="3.1415926535897931" />
<xacro:property name="link_length" value="0.3" />
<xacro:property name="link_radius" value="0.05" />
<xacro:property name="link_mass" value="1.5" />
```

### Making Templates
A template is like a pattern. You can make one arm pattern and use it for both arms.

```xml
<xacro:macro name="simple_arm" params="prefix parent_link x y z roll pitch yaw">
  <!-- Shoulder joint -->
  <joint name="${prefix}_shoulder_joint" type="revolute">
    <parent link="${parent_link}"/>
    <child link="${prefix}_upper_arm_link"/>
    <origin xyz="${x} ${y} ${z}" rpy="${roll} ${pitch} ${yaw}"/>
    <axis xyz="0 1 0"/>
    <limit lower="${-M_PI/2}" upper="${M_PI/2}" effort="50" velocity="${M_PI/2}"/>
  </joint>

  <link name="${prefix}_upper_arm_link">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
      <material name="light_gray"/>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1.5"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.001"/>
    </inertial>
  </link>

  <!-- Elbow joint -->
  <joint name="${prefix}_elbow_joint" type="revolute">
    <parent link="${prefix}_upper_arm_link"/>
    <child link="${prefix}_lower_arm_link"/>
    <origin xyz="0 0 -0.3" rpy="0 0 0"/>
    <axis xyz="1 0 0"/>
    <limit lower="0" upper="${M_PI/2}" effort="30" velocity="${M_PI/2}"/>
  </joint>

  <link name="${prefix}_lower_arm_link">
    <visual>
      <geometry>
        <cylinder length="0.25" radius="0.05"/>
      </geometry>
      <material name="light_gray"/>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.25" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.005" ixy="0" ixz="0" iyy="0.005" iyz="0" izz="0.0005"/>
    </inertial>
  </link>
</xacro:macro>
```

### Using Templates
Now we can make both arms with just two lines:

```xml
<!-- Make left arm -->
<xacro:simple_arm prefix="left" parent_link="base_link" x="0.15" y="0.1" z="0.15" roll="0" pitch="0" yaw="0"/>

<!-- Make right arm -->
<xacro:simple_arm prefix="right" parent_link="base_link" x="0.15" y="-0.1" z="0.15" roll="0" pitch="0" yaw="0"/>
```

## Adding Sensors

We can add sensors to our robots. This lets the robot see and feel its world in the computer.

### Camera Sensor
A camera sensor lets the robot see like a human eye:

```xml
<link name="camera_link">
  <visual>
    <geometry>
      <box size="0.02 0.04 0.02"/>
    </geometry>
    <material name="black"/>
  </visual>
  <collision>
    <geometry>
      <box size="0.02 0.04 0.02"/>
    </geometry>
  </collision>
  <inertial>
    <mass value="0.01"/>
    <inertia ixx="1e-6" ixy="0" ixz="0" iyy="1e-6" iyz="0" izz="1e-6"/>
  </inertial>
</link>

<joint name="head_to_camera" type="fixed">
  <parent link="head_link"/>
  <child link="camera_link"/>
  <origin xyz="0.05 0 0" rpy="0 0 0"/>
</joint>

<gazebo reference="camera_link">
  <sensor type="camera" name="camera1">
    <update_rate>30.0</update_rate>
    <camera name="head_camera">
      <horizontal_fov>1.3962634</horizontal_fov>
      <image>
        <width>800</width>
        <height>800</height>
        <format>R8G8B8</format>
      </image>
      <clip>
        <near>0.02</near>
        <far>300</far>
      </clip>
    </camera>
    <plugin name="camera_controller" filename="libgazebo_ros_camera.so">
      <alwaysOn>true</alwaysOn>
      <updateRate>0.0</updateRate>
      <cameraName>my_robot/camera1</cameraName>
      <imageTopicName>image_raw</imageTopicName>
      <cameraInfoTopicName>camera_info</cameraInfoTopicName>
      <frameName>camera_link</frameName>
    </plugin>
  </sensor>
</gazebo>
```

### IMU Sensor
An IMU sensor helps the robot know where it is and how it's moving:

```xml
<gazebo reference="imu_link">
  <sensor type="imu" name="imu_sensor">
    <always_on>true</always_on>
    <update_rate>100</update_rate>
    <imu>
      <angular_velocity>
        <x>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>2e-4</stddev>
          </noise>
        </x>
        <y>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>2e-4</stddev>
          </noise>
        </y>
        <z>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>2e-4</stddev>
          </noise>
        </z>
      </angular_velocity>
      <linear_acceleration>
        <x>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>1.7e-2</stddev>
          </noise>
        </x>
        <y>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>1.7e-2</stddev>
          </noise>
        </y>
        <z>
          <noise type="gaussian">
            <mean>0.0</mean>
            <stddev>1.7e-2</stddev>
          </noise>
        </z>
      </linear_acceleration>
    </imu>
  </sensor>
</gazebo>
```

## How Robots Move

For a robot to walk, all the joints need to work together:

### Walking Parts
- Hip joints: Let legs swing back and forth
- Knee joints: Let legs bend up and down
- Ankle joints: Help with balance
- Arms: Help keep the robot steady

### Staying Balanced
- Keep the robot's weight over its feet
- Move arms to stay steady
- Make feet wide for better balance

## Fixing Common Problems

### Check Your Robot Model
```bash
# Check for errors
check_urdf robot_model.urdf

# See how parts connect
urdf_to_graphiz robot_model.urdf
```

### Common Problems
1. **Missing weight info**: Robot moves weird in simulation
2. **Wrong joint limits**: Robot can't move right
3. **Too many fixed joints**: Robot can't move
4. **Wrong positions**: Parts connect wrong

## Best Ways to Build Robots

1. **Start simple**: Make basic robots first, then add more
2. **Test often**: Check after each change
3. **Match real parts**: Make joints like real robot parts
4. **Test in computer first**: Make sure it works before building
5. **Write it down**: Keep notes on settings

## Summary

Building robot models with URDF means connecting many body parts with joints. Xacro helps by letting us reuse parts. Good weight settings make the robot move right in simulation. Adding sensors lets the robot see and feel its world.

## References

Open Robotics. (2023). *Xacro: XML Macros*. ROS Documentation. https://docs.ros.org/en/rolling/Tutorials/URDF/Using-Xacro-to-Clean-Up-a-URDF-Model.html