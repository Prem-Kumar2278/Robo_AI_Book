---
title: "Lab Exercise - Building Your First ROS 2 Node"
sidebar_position: 4
description: "Hands-on lab to understand ROS 2 architecture by creating your first node"
---

# Lab Exercise: Building Your First ROS 2 Node

## Learning Objectives

After completing this lab, you will be able to:
- Set up a ROS 2 development environment
- Create and run a basic ROS 2 node in Python
- Implement publisher-subscriber communication
- Test your node's functionality

## Prerequisites

Before starting this lab, you need:
- A computer with ROS 2 installed (Humble Hawksbill or later recommended)
- Python 3.8 or later
- Basic Python programming knowledge
- Command line interface familiarity

## Setup Instructions

### 1. Verify ROS 2 Installation

First, ensure ROS 2 is properly installed:

```bash
# Source the ROS 2 installation
source /opt/ros/humble/setup.bash  # Replace with your ROS 2 distribution

# Verify installation
ros2 --version
```

### 2. Create a Workspace

Create a workspace for your ROS 2 packages:

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build
source install/setup.bash
```

### 3. Create a Package

Create a new package for this lab:

```bash
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python my_robot_tutorials
cd my_robot_tutorials
```

## Exercise Steps

### Step 1: Create a Basic Node

Create the main Python file for your node:

1. Navigate to the package directory: `cd ~/ros2_ws/src/my_robot_tutorials`
2. Create the Python directory: `mkdir my_robot_tutorials`
3. Create the basic node file: `touch my_robot_tutorials/basic_node.py`
4. Make it executable: `chmod +x my_robot_tutorials/basic_node.py`

Now add the following content to `my_robot_tutorials/basic_node.py`:

```python
#!/usr/bin/env python3

"""
Basic ROS 2 Node Example
This node demonstrates the fundamental structure of a ROS 2 node.
"""

import rclpy
from rclpy.node import Node


class BasicNode(Node):
    """A basic ROS 2 node that logs a message."""

    def __init__(self):
        super().__init__('basic_node')
        self.get_logger().info('Hello from basic_node!')


def main(args=None):
    rclpy.init(args=args)
    node = BasicNode()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### Step 2: Add Publisher Functionality

Now let's enhance the node to publish messages. Add this functionality to the same file by replacing the BasicNode class:

```python
#!/usr/bin/env python3

"""
Enhanced ROS 2 Node Example
This node demonstrates publisher functionality.
"""

import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class BasicNode(Node):
    """A ROS 2 node that publishes messages."""

    def __init__(self):
        super().__init__('basic_node')
        self.publisher_ = self.create_publisher(String, 'chatter', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0
        self.get_logger().info('Basic node initialized with publisher')

    def timer_callback(self):
        msg = String()
        msg.data = f'Hello ROS 2 World: {self.i}'
        self.publisher_.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.i += 1


def main(args=None):
    rclpy.init(args=args)
    node = BasicNode()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### Step 3: Create a Subscriber Node

Create a new file for the subscriber: `touch my_robot_tutorials/listener_node.py` and make it executable:

```bash
chmod +x my_robot_tutorials/listener_node.py
```

Add the following content to `my_robot_tutorials/listener_node.py`:

```python
#!/usr/bin/env python3

"""
ROS 2 Subscriber Node
This node listens to messages published by other nodes.
"""

import rclpy
from rclpy.node import Node
from std_msgs.msg import String


class ListenerNode(Node):
    """A ROS 2 node that subscribes to messages."""

    def __init__(self):
        super().__init__('listener_node')
        self.subscription = self.create_subscription(
            String,
            'chatter',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning
        self.get_logger().info('Listener node initialized')

    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: "{msg.data}"')


def main(args=None):
    rclpy.init(args=args)
    node = ListenerNode()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()


if __name__ == '__main__':
    main()
```

### Step 4: Update Package Configuration

Update the `setup.py` file in the package root to make your nodes executable:

```python
from setuptools import setup
import os
from glob import glob

package_name = 'my_robot_tutorials'

setup(
    name=package_name,
    version='0.0.0',
    packages=[package_name],
    data_files=[
        ('share/ament_index/resource_index/packages',
            ['resource/' + package_name]),
        ('share/' + package_name, ['package.xml']),
    ],
    install_requires=['setuptools'],
    zip_safe=True,
    maintainer='Your Name',
    maintainer_email='your.email@example.com',
    description='Basic ROS 2 tutorials for learning',
    license='Apache License 2.0',
    tests_require=['pytest'],
    entry_points={
        'console_scripts': [
            'basic_node = my_robot_tutorials.basic_node:main',
            'listener_node = my_robot_tutorials.listener_node:main',
        ],
    },
)
```

### Step 5: Build and Test Your Nodes

1. Navigate to your workspace: `cd ~/ros2_ws`
2. Build your package: `colcon build --packages-select my_robot_tutorials`
3. Source the workspace: `source install/setup.bash`

### Step 6: Run the Publisher Node

In one terminal:

```bash
source ~/ros2_ws/install/setup.bash
ros2 run my_robot_tutorials basic_node
```

### Step 7: Run the Subscriber Node

In a second terminal:

```bash
source ~/ros2_ws/install/setup.bash
ros2 run my_robot_tutorials listener_node
```

## Expected Outcome

You should see the publisher node output messages like:
```
[INFO] [1690848000.123456789] [basic_node]: Publishing: "Hello ROS 2 World: 0"
[INFO] [1690848000.623456789] [basic_node]: Publishing: "Hello ROS 2 World: 1"
```

And the subscriber node should receive them:
```
[INFO] [1690848000.124456789] [listener_node]: I heard: "Hello ROS 2 World: 0"
[INFO] [1690848000.624456789] [listener_node]: I heard: "Hello ROS 2 World: 1"
```

This demonstrates the publish-subscribe communication pattern that forms the backbone of ROS 2 architecture.

## Troubleshooting

- **"Command 'ros2' not found"**: Ensure you've sourced your ROS 2 installation
- **"Package 'my_robot_tutorials' not found"**: Make sure you built the package and sourced the workspace
- **Nodes not communicating**: Check that both terminals have sourced the workspace
- **Permission errors**: Ensure Python files are executable with `chmod +x`

## Extensions

1. Modify the message content to include timestamps
2. Create additional topics and publishers
3. Add parameters to control the publishing rate
4. Implement a service alongside the publisher/subscriber

## References

Open Robotics. (2023). *Creating your first ROS 2 package*. ROS Documentation. https://docs.ros.org/en/rolling/Tutorials/Creating-A-Package.html

Open Robotics. (2023). *Writing a simple publisher and subscriber (Python)*. ROS Documentation. https://docs.ros.org/en/rolling/Tutorials/Writing-A-Simple-Py-Publisher-And-Subscriber.html