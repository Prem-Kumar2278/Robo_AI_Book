---
title: "Introduction to ROS 2 Architecture"
sidebar_position: 1
description: "Learn the core concepts of ROS 2 as a robotic nervous system"
---

# Introduction to ROS 2 Architecture

## Learning Objectives

After completing this chapter, you will be able to:
- Explain the core architecture of ROS 2 as a robotic nervous system
- Identify the main components of the ROS 2 framework
- Understand how ROS 2 differs from ROS 1
- Describe the role of DDS in ROS 2 communication

## Prerequisites

Before starting this chapter, you should:
- Have basic Python programming knowledge
- Understand fundamental robotics concepts
- Be familiar with the command line interface

## What is ROS 2?

Robot Operating System 2 (ROS 2) is not an operating system in the traditional sense, but rather a flexible framework for writing robotic software. It's a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robotic behavior across a wide variety of robotic platforms.

ROS 2 serves as the "nervous system" of a robot, coordinating communication between different components and enabling them to work together seamlessly.

### The Nervous System Analogy

Just as the biological nervous system coordinates the various parts of an organism, ROS 2 coordinates the various components of a robot:

- **Sensors** (like eyes, ears, touch sensors) publish data about the environment
- **Processors** (like the brain) consume sensor data and make decisions
- **Actuators** (like muscles) receive commands and execute actions
- **Communication pathways** (like nerves) carry information between components

## Core Architecture Components

### The ROS 2 Nervous System Diagram

The following diagram illustrates the ROS 2 architecture as a robotic nervous system:

import Diagram from '@site/src/components/Diagram';

<Diagram
  src="/img/ros2-architecture-diagram.txt"
  alt="ROS 2 Architecture as a Nervous System"
  caption="ROS 2 Architecture: Shows the communication between different nodes similar to a biological nervous system."
/>

### Nodes

A **Node** is the fundamental unit of computation in ROS 2. Think of a node as a single process that performs a specific task. In the nervous system analogy, nodes are like specialized organs or regions of the brain that handle specific functions.

```python
import rclpy
from rclpy.node import Node

class MinimalNode(Node):

    def __init__(self):
        super().__init__('minimal_node')
        self.get_logger().info('Hello from my_node!')

def main(args=None):
    rclpy.init(args=args)
    node = MinimalNode()

    # Keep the node alive
    rclpy.spin(node)

    # Clean up
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Topics and Messages

**Topics** are named buses over which nodes exchange messages. They represent the communication channels in the robotic nervous system. **Messages** are the data structures that flow through these channels.

In our nervous system analogy, topics are like specific nerve pathways (e.g., visual pathway, motor pathway), and messages are the electrochemical signals that travel along them.

### Services

**Services** provide a request/reply communication pattern, similar to a function call. A node sends a request and waits for a response. This is like the brain sending a specific command to a muscle and waiting for confirmation that the action was performed.

## DDS: The Foundation

ROS 2 uses **Data Distribution Service (DDS)** as its underlying communication middleware. DDS provides:

- **Discovery**: Nodes automatically find each other
- **Reliability**: Messages are guaranteed to be delivered
- **Real-time performance**: Deterministic behavior for time-critical applications
- **Quality of Service (QoS)**: Configurable policies for different communication needs

## Key Differences from ROS 1

| Feature | ROS 1 | ROS 2 |
|---------|-------|-------|
| Communication | Master-based | DDS-based (no master) |
| Languages | Primarily C++/Python | Multi-language support |
| Real-time | Limited | First-class support |
| Security | Limited | Built-in security |
| Deployment | Single machine | Multi-machine, distributed |

## Summary

ROS 2 architecture provides a robust foundation for robotic applications by:

1. Breaking complex systems into manageable nodes
2. Providing standardized communication mechanisms
3. Supporting distributed and real-time applications
4. Enabling multi-language development

Understanding this architecture is crucial as it forms the foundation for all subsequent robotic development in this textbook.

## References

Lupashin, S., & Quigley, M. (2020). *An introduction to the Robot Operating System (ROS)*. In *Robot Operating System (ROS)* (pp. 1-25). Springer. https://doi.org/10.1007/978-3-030-40135-8_1

ROS.org. (2023). *About ROS 2*. Open Robotics. https://docs.ros.org/en/rolling/Concepts/About-ROS-2.html