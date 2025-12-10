---
title: "Lab: Your First Robot Model"
sidebar_position: 8
description: "Make and see a simple robot model"
---

# Lab: Your First Robot Model

## What You'll Do

In this lab, you will:
- Make a simple robot file
- Use shortcuts to make work easier
- See your robot on screen
- Check if your robot file is correct

## Before You Start

For this lab, you need:
- Computer with ROS 2
- Know XML basics
- Know 3D positions (x, y, z)
- Know basic ROS 2 (nodes, topics)

## Setup

### 1. Check ROS 2

Make sure ROS 2 works:

```bash
# Start ROS 2
source /opt/ros/humble/setup.bash  # Use your ROS 2 version

# Check if it works
ros2 --version
```

### 2. Make Workspace and Package

Make a place for your robot files:

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build
source install/setup.bash
```

Make a package for your robot:

```bash
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_cmake my_robot_description
cd my_robot_description
```

### 3. Make Folders

Make folders for your robot files:

```bash
mkdir -p urdf
mkdir -p meshes
mkdir -p launch
mkdir -p config
```

## Make Your Robot

### Step 1: Make Basic Robot File

Make a simple robot with a base and one arm. Make the file `urdf/simple_robot.urdf`:

```xml
<?xml version="1.0"?>
<robot name="simple_robot">
  <!-- Base part -->
  <link name="base_link">
    <visual>
      <geometry>
        <cylinder length="0.2" radius="0.2"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.2" radius="0.2"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5"/>
      <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Arm base -->
  <joint name="arm_base_joint" type="revolute">
    <parent link="base_link"/>
    <child link="arm_base_link"/>
    <origin xyz="0 0 0.2" rpy="0 0 0"/>
    <axis xyz="0 0 1"/>
    <limit lower="-1.57" upper="1.57" effort="100" velocity="1"/>
  </joint>

  <link name="arm_base_link">
    <visual>
      <geometry>
        <box size="0.05 0.05 0.1"/>
      </geometry>
      <material name="red">
        <color rgba="1 0 0 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.05 0.05 0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.001" ixy="0" ixz="0" iyy="0.001" iyz="0" izz="0.001"/>
    </inertial>
  </link>

  <!-- Upper arm -->
  <joint name="shoulder_joint" type="revolute">
    <parent link="arm_base_link"/>
    <child link="upper_arm_link"/>
    <origin xyz="0 0 0.05" rpy="0 0 0"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.57" upper="1.57" effort="50" velocity="1"/>
  </joint>

  <link name="upper_arm_link">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
      <material name="green">
        <color rgba="0 1 0 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.001"/>
    </inertial>
  </link>

  <!-- Lower arm -->
  <joint name="elbow_joint" type="revolute">
    <parent link="upper_arm_link"/>
    <child link="lower_arm_link"/>
    <origin xyz="0 0 -0.3" rpy="0 0 0"/>
    <axis xyz="1 0 0"/>
    <limit lower="0" upper="1.57" effort="30" velocity="1"/>
  </joint>

  <link name="lower_arm_link">
    <visual>
      <geometry>
        <cylinder length="0.25" radius="0.05"/>
      </geometry>
      <material name="yellow">
        <color rgba="1 1 0 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.25" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="0.5"/>
      <inertia ixx="0.005" ixy="0" ixz="0" iyy="0.005" iyz="0" izz="0.0005"/>
    </inertial>
  </link>
</robot>
```

### Step 2: Check Your Robot File

Check if your robot file has errors:

```bash
# Go to your workspace
cd ~/ros2_ws

# Start the workspace
source install/setup.bash

# Check the robot file
check_urdf src/my_robot_description/urdf/simple_robot.urdf
```

If it works, you will see a message showing the robot parts and joints.

### Step 3: Make an RViz File

Make a file to see your robot on screen. Make `launch/display_robot.launch.py`:

```python
import os
from launch import LaunchDescription
from launch.actions import DeclareLaunchArgument
from launch.substitutions import Command, LaunchConfiguration
from launch_ros.actions import Node
from launch_ros.substitutions import FindPackageShare

def generate_launch_description():
    # Get the package
    pkg_share = FindPackageShare(package='my_robot_description').find('my_robot_description')

    # Set file paths
    default_model_path = os.path.join(pkg_share, 'urdf/simple_robot.urdf')
    default_rviz_config_path = os.path.join(pkg_share, 'config/rviz_config.rviz')

    # Set up arguments
    declare_model_path = DeclareLaunchArgument(
        name='model',
        default_value=default_model_path,
        description='Path to robot file'
    )

    declare_rviz_config_file = DeclareLaunchArgument(
        name='rviz_config_file',
        default_value=default_rviz_config_path,
        description='Path to RVIZ config file'
    )

    # Set up launch
    model = LaunchConfiguration('model')
    rviz_config_file = LaunchConfiguration('rviz_config_file')

    # Robot publisher node
    robot_state_publisher_node = Node(
        package='robot_state_publisher',
        executable='robot_state_publisher',
        parameters=[{'robot_description': Command(['xacro ', model])}]
    )

    # RViz node
    rviz_node = Node(
        package='rviz2',
        executable='rviz2',
        name='rviz2',
        output='screen',
        arguments=['-d', rviz_config_file]
    )

    # Set up the launch
    ld = LaunchDescription()

    # Add launch options
    ld.add_action(declare_model_path)
    ld.add_action(declare_rviz_config_file)

    # Add nodes
    ld.add_action(robot_state_publisher_node)
    ld.add_action(rviz_node)

    return ld
```

### Step 4: Make RViz Settings

Make `config/rviz_config.rviz`:

```yaml
Panels:
  - Class: rviz_common/Displays
    Help Height: 78
    Name: Displays
    Property Tree Widget:
      Expanded:
        - /Global Options1
        - /Status1
        - /RobotModel1
      Splitter Ratio: 0.5
    Tree Height: 617
Visualization Manager:
  Class: ""
  Displays:
    - Alpha: 0.5
      Cell Size: 1
      Class: rviz_default_plugins/Grid
      Color: 160; 160; 164
      Enabled: true
      Line Style:
        Line Width: 0.029999999329447746
        Value: Lines
      Name: Grid
      Normal Cell Count: 0
      Offset:
        X: 0
        Y: 0
        Z: 0
      Plane: XY
      Plane Cell Count: 10
      Reference Frame: <Fixed Frame>
      Value: true
    - Alpha: 1
      Class: rviz_default_plugins/RobotModel
      Collision Enabled: false
      Description File: ""
      Description Source: Topic
      Description Topic:
        Depth: 5
        Durability Policy: Volatile
        History Policy: Keep Last
        Reliability Policy: Reliable
        Value: /robot_description
      Enabled: true
      Links:
        All Links Enabled: true
        Expand Joint Details: false
        Expand Link Details: false
        Expand Tree: false
        Link Tree Style: Links in Alphabetic Order
        arm_base_link:
          Alpha: 1
          Show Axes: false
          Show Trail: false
          Value: true
        base_link:
          Alpha: 1
          Show Axes: false
          Show Trail: false
          Value: true
        lower_arm_link:
          Alpha: 1
          Show Axes: false
          Show Trail: false
          Value: true
        upper_arm_link:
          Alpha: 1
          Show Axes: false
          Show Trail: false
          Value: true
      Mass Properties:
        Inertia: false
        Mass: false
      Name: RobotModel
      TF Prefix: ""
      Update Interval: 0
      Value: true
      Visual Enabled: true
  Enabled: true
  Global Options:
    Background Color: 48; 48; 48
    Fixed Frame: base_link
    Frame Rate: 30
  Name: root
  Tools:
    - Class: rviz_default_plugins/Interact
      Hide Inactive Objects: true
    - Class: rviz_default_plugins/MoveCamera
    - Class: rviz_default_plugins/Select
    - Class: rviz_default_plugins/FocusCamera
  Transformation:
    Current:
      Class: rviz_default_plugins/TF
  Value: true
  Views:
    Current:
      Class: rviz_default_plugins/Orbit
      Distance: 1.5
      Enable Stereo Rendering:
        Stereo Eye Separation: 0.05999999865889549
        Stereo Focal Distance: 1
        Swap Stereo Eyes: false
        Value: false
      Focal Point:
        X: 0
        Y: 0
        Z: 0
      Focal Shape Fixed Size: true
      Focal Shape Size: 0.05000000074505806
      Invert Z Axis: false
      Name: Current View
      Near Clip Distance: 0.009999999776482582
      Pitch: 0.5
      Target Frame: base_link
      Value: Orbit (rviz)
      Yaw: 0.5
    Saved: ~
Window Geometry:
  Displays:
    collapsed: false
  Height: 846
  Width: 1200
```

### Step 5: Make Xacro Version

Make a Xacro version of your robot to make it easier to change. Make `urdf/simple_robot.xacro`:

```xml
<?xml version="1.0"?>
<robot name="simple_robot" xmlns:xacro="http://www.ros.org/wiki/xacro">

  <!-- Set values -->
  <xacro:property name="M_PI" value="3.14159265359"/>
  <xacro:property name="base_radius" value="0.2"/>
  <xacro:property name="base_length" value="0.2"/>
  <xacro:property name="arm_radius" value="0.05"/>

  <!-- Base part -->
  <link name="base_link">
    <visual>
      <geometry>
        <cylinder length="${base_length}" radius="${base_radius}"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="${base_length}" radius="${base_radius}"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="5"/>
      <inertia ixx="0.1" ixy="0" ixz="0" iyy="0.1" iyz="0" izz="0.1"/>
    </inertial>
  </link>

  <!-- Arm template -->
  <xacro:macro name="simple_arm" params="prefix parent_link x y z">
    <joint name="${prefix}_base_joint" type="revolute">
      <parent link="${parent_link}"/>
      <child link="${prefix}_base_link"/>
      <origin xyz="${x} ${y} ${z}" rpy="0 0 0"/>
      <axis xyz="0 0 1"/>
      <limit lower="-${M_PI/2}" upper="${M_PI/2}" effort="100" velocity="1"/>
    </joint>

    <link name="${prefix}_base_link">
      <visual>
        <geometry>
          <box size="0.05 0.05 0.1"/>
        </geometry>
        <material name="red">
          <color rgba="1 0 0 1"/>
        </material>
      </visual>
      <collision>
        <geometry>
          <box size="0.05 0.05 0.1"/>
        </geometry>
      </collision>
      <inertial>
        <mass value="0.5"/>
        <inertia ixx="0.001" ixy="0" ixz="0" iyy="0.001" iyz="0" izz="0.001"/>
      </inertial>
    </link>

    <joint name="${prefix}_shoulder_joint" type="revolute">
      <parent link="${prefix}_base_link"/>
      <child link="${prefix}_upper_arm_link"/>
      <origin xyz="0 0 0.05" rpy="0 0 0"/>
      <axis xyz="0 1 0"/>
      <limit lower="-${M_PI/2}" upper="${M_PI/2}" effort="50" velocity="1"/>
    </joint>

    <link name="${prefix}_upper_arm_link">
      <visual>
        <geometry>
          <cylinder length="0.3" radius="${arm_radius}"/>
        </geometry>
        <material name="green">
          <color rgba="0 1 0 1"/>
        </material>
      </visual>
      <collision>
        <geometry>
          <cylinder length="0.3" radius="${arm_radius}"/>
        </geometry>
      </collision>
      <inertial>
        <mass value="1"/>
        <inertia ixx="0.01" ixy="0" ixz="0" iyy="0.01" iyz="0" izz="0.001"/>
      </inertial>
    </link>

    <joint name="${prefix}_elbow_joint" type="revolute">
      <parent link="${prefix}_upper_arm_link"/>
      <child link="${prefix}_lower_arm_link"/>
      <origin xyz="0 0 -0.3" rpy="0 0 0"/>
      <axis xyz="1 0 0"/>
      <limit lower="0" upper="${M_PI/2}" effort="30" velocity="1"/>
    </joint>

    <link name="${prefix}_lower_arm_link">
      <visual>
        <geometry>
          <cylinder length="0.25" radius="${arm_radius}"/>
        </geometry>
        <material name="yellow">
          <color rgba="1 1 0 1"/>
        </material>
      </visual>
      <collision>
        <geometry>
          <cylinder length="0.25" radius="${arm_radius}"/>
        </geometry>
      </collision>
      <inertial>
        <mass value="0.5"/>
        <inertia ixx="0.005" ixy="0" ixz="0" iyy="0.005" iyz="0" izz="0.0005"/>
      </inertial>
    </link>
  </xacro:macro>

  <!-- Make an arm -->
  <xacro:simple_arm prefix="left" parent_link="base_link" x="0" y="0.15" z="0.1"/>

</robot>
```

### Step 6: Build and Run Your Robot

1. Go to workspace: `cd ~/ros2_ws`
2. Build: `colcon build --packages-select my_robot_description`
3. Start: `source install/setup.bash`

### Step 7: See Your Robot in RViz

```bash
# Start the display
ros2 launch my_robot_description display_robot.launch.py model:=$(ros2 pkg prefix my_robot_description)/share/my_robot_description/urdf/simple_robot.urdf
```

## See in Gazebo

### Step 8: Make Gazebo File

To see your robot in Gazebo, make `launch/gazebo_robot.launch.py`:

```python
import os
from launch import LaunchDescription
from launch.actions import ExecuteProcess
from launch.substitutions import Command
from launch_ros.actions import Node
from launch_ros.substitutions import FindPackageShare

def generate_launch_description():
    pkg_share = FindPackageShare(package='my_robot_description').find('my_robot_description')
    world_path = os.path.join(pkg_share, 'worlds', 'simple_room.world')

    # Make worlds folder if needed
    worlds_dir = os.path.join(pkg_share, 'worlds')
    if not os.path.exists(worlds_dir):
        os.makedirs(worlds_dir)

    # Make a simple world
    world_content = '''<?xml version="1.0" ?>
<sdf version="1.6">
  <world name="simple_room">
    <include>
      <uri>model://ground_plane</uri>
    </include>
    <include>
      <uri>model://sun</uri>
    </include>
  </world>
</sdf>'''

    with open(world_path, 'w') as world_file:
        world_file.write(world_content)

    model_path = os.path.join(pkg_share, 'urdf/simple_robot.urdf')

    robot_state_publisher_node = Node(
        package='robot_state_publisher',
        executable='robot_state_publisher',
        parameters=[{'robot_description': Command(['xacro ', model_path])}]
    )

    # Start Gazebo server
    start_gazebo_server = ExecuteProcess(
        cmd=['gzserver', '-s', 'libgazebo_ros_init.so', '-s', 'libgazebo_ros_factory.so', world_path],
        output='screen'
    )

    # Start Gazebo viewer
    start_gazebo_client = ExecuteProcess(
        cmd=['gzclient'],
        output='screen'
    )

    spawn_robot = Node(
        package='gazebo_ros',
        executable='spawn_entity.py',
        arguments=['-entity', 'simple_robot', '-topic', 'robot_description'],
        output='screen'
    )

    return LaunchDescription([
        start_gazebo_server,
        start_gazebo_client,
        robot_state_publisher_node,
        spawn_robot,
    ])
```

### Step 9: Add Gazebo Parts

Update your robot file to work with Gazebo. Make `urdf/simple_robot.gazebo.xacro`:

```xml
<?xml version="1.0"?>
<robot name="simple_robot" xmlns:xacro="http://www.ros.org/wiki/xacro">

  <!-- Include the basic robot -->
  <xacro:include filename="simple_robot.xacro" />

  <!-- Gazebo colors -->
  <gazebo reference="base_link">
    <material>Gazebo/Blue</material>
  </gazebo>

  <gazebo reference="arm_base_link">
    <material>Gazebo/Red</material>
  </gazebo>

  <gazebo reference="upper_arm_link">
    <material>Gazebo/Green</material>
  </gazebo>

  <gazebo reference="lower_arm_link">
    <material>Gazebo/Yellow</material>
  </gazebo>

  <!-- Gazebo tools -->
  <gazebo>
    <plugin name="joint_state_publisher" filename="libgazebo_ros_joint_state_publisher.so">
      <joint_name>arm_base_joint</joint_name>
      <joint_name>shoulder_joint</joint_name>
      <joint_name>elbow_joint</joint_name>
    </plugin>
  </gazebo>

  <!-- Physics -->
  <gazebo>
    <plugin name="gazebo_ros_control" filename="libgazebo_ros_control.so">
      <robotNamespace>/simple_robot</robotNamespace>
    </plugin>
  </gazebo>

</robot>
```

### Step 10: Start Gazebo

To start your robot in Gazebo:

```bash
# Build the package
cd ~/ros2_ws
colcon build --packages-select my_robot_description
source install/setup.bash

# Start Gazebo with your robot
ros2 launch my_robot_description gazebo_robot.launch.py
```

## What You Should See

### In RViz:
- Your robot model:
  - Blue round base
  - Red arm base
  - Green upper arm
  - Yellow lower arm
  - All joints connected
  - You can move joints

### In Gazebo:
- Robot in a 3D world
- Physics working
- You can interact with robot
- Can add sensors later
- Can test robot controls

## Fix Problems

- **"Package not found"**: Make sure you built and started the workspace
- **"Wrong robot file"**: Check for XML errors (wrong tags, missing quotes)
- **"No connection"**: Check that all joints are connected
- **RViz shows nothing**: Check robot settings

## More Things to Try

1. Add more arms/legs for a full robot
2. Add collision settings for all parts
3. Add sensors to your robot
4. Make a walking motion

## References

Open Robotics. (2023). *Building a Visual Robot Model with URDF*. ROS Documentation. https://docs.ros.org/en/rolling/Tutorials/URDF/Building-a-Visual-Robot-Model-with-URDF.html