---
title: "Nodes, Topics, and Services"
sidebar_position: 2
description: "Learn how to implement Nodes, Topics, and Services for humanoid control"
---

# Nodes, Topics, and Services

## Learning Objectives

After completing this chapter, you will be able to:
- Create and run ROS 2 nodes in Python
- Implement publisher-subscriber communication using topics
- Create and use services for request-reply communication
- Design effective communication patterns for humanoid control

## Prerequisites

Before starting this chapter, you should:
- Understand the basic ROS 2 architecture concepts
- Have Python programming experience
- Be familiar with the command line interface

## Creating ROS 2 Nodes

A ROS 2 node is a process that performs computation. Nodes are organized into packages to be easily shared and reused. Let's examine the anatomy of a ROS 2 node:

### Basic Node Structure

```python
import rclpy
from rclpy.node import Node

class MyNode(Node):
    def __init__(self):
        # Initialize the node with a name
        super().__init__('node_name')
        # Node initialization code goes here
        self.get_logger().info('Node has been initialized')

def main(args=None):
    # Initialize the ROS client library
    rclpy.init(args=args)

    # Create an instance of your node
    my_node = MyNode()

    # Keep the node alive
    rclpy.spin(my_node)

    # Destroy the node explicitly (optional)
    my_node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Publishers and Subscribers

The most common communication pattern in ROS 2 is **publish-subscribe**, where nodes publish data to topics and other nodes subscribe to those topics.

### Publisher Example

Here's a publisher that sends string messages:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):

    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = f'Hello World: {self.i}'
        self.publisher_.publish(msg)
        self.get_logger().info(f'Publishing: "{msg.data}"')
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Subscriber Example

And here's a subscriber that receives those messages:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalSubscriber(Node):

    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info(f'I heard: "{msg.data}"')

def main(args=None):
    rclpy.init(args=args)
    minimal_subscriber = MinimalSubscriber()
    rclpy.spin(minimal_subscriber)
    minimal_subscriber.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Quality of Service (QoS)

QoS settings allow you to control the behavior of publishers and subscribers:

```python
from rclpy.qos import QoSProfile, ReliabilityPolicy, DurabilityPolicy

# Create a QoS profile for reliable, transient-local communication
qos_profile = QoSProfile(
    depth=10,
    reliability=ReliabilityPolicy.RELIABLE,
    durability=DurabilityPolicy.TRANSIENT_LOCAL
)

self.publisher_ = self.create_publisher(String, 'topic', qos_profile)
```

## Services

Services provide a request-response communication pattern, which is useful for humanoid control where specific actions need to be requested and confirmed.

### Service Server Example

```python
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class MinimalService(Node):

    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info(f'Returning: {response.sum}')
        return response

def main(args=None):
    rclpy.init(args=args)
    minimal_service = MinimalService()
    rclpy.spin(minimal_service)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Service Client Example

```python
import rclpy
from rclpy.node import Node
from example_interfaces.srv import AddTwoInts

class MinimalClient(Node):

    def __init__(self):
        super().__init__('minimal_client')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('Service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        self.future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()

def main(args=None):
    rclpy.init(args=args)
    minimal_client = MinimalClient()
    response = minimal_client.send_request(1, 2)
    minimal_client.get_logger().info(f'Result: {response.sum}')
    minimal_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Data Flow in ROS 2 Systems

Understanding data flow is crucial for designing effective robotic systems. In ROS 2, data flows through the system via topics, services, and actions, creating complex communication patterns.

### Basic Data Flow Patterns

#### Publisher-Subscriber Pattern
The most common pattern involves a publisher sending data to a topic and one or more subscribers receiving that data:

```
[Publisher Node] --(Message)--> [Topic] --(Message)--> [Subscriber Node]
```

Data flows:
1. Publisher creates and publishes a message to a topic
2. The ROS 2 middleware (DDS) handles message delivery
3. Subscribers receive the message in their callback functions
4. Subscribers process the message and may publish results to other topics

#### Service Request-Response Pattern
For synchronous communication, services provide a request-response pattern:

```
[Service Client] --(Request)--> [Service Server]
[Service Server] --(Response)--> [Service Client]
```

### Data Flow in Humanoid Control Systems

For humanoid robots, specific data flow patterns are essential:

#### Joint State Data Flow
Publish joint positions, velocities, and efforts for all robot joints:

```python
from sensor_msgs.msg import JointState

class JointStatePublisher(Node):
    def __init__(self):
        super().__init__('joint_state_publisher')
        self.publisher_ = self.create_publisher(JointState, 'joint_states', 10)

    def publish_joint_states(self, positions, velocities, efforts):
        msg = JointState()
        msg.name = ['joint1', 'joint2', 'joint3']  # Define joint names
        msg.position = positions
        msg.velocity = velocities
        msg.effort = efforts
        msg.header.stamp = self.get_clock().now().to_msg()
        self.publisher_.publish(msg)
```

The data flow for joint states typically follows:
1. Individual joint controllers publish their state to specific topics
2. A joint state publisher aggregates all joint information
3. The aggregated joint state is published to `/joint_states`
4. Visualization tools (RViz) and other nodes subscribe to `/joint_states`

#### Command Data Flow
Commands flow from high-level controllers to actuators:

```python
from std_msgs.msg import Float64MultiArray

class CommandRelay(Node):
    def __init__(self):
        super().__init__('command_relay')
        self.command_sub = self.create_subscription(
            Float64MultiArray,
            'joint_commands',
            self.command_callback,
            10
        )
        # Publishers for individual joints would go here

    def command_callback(self, msg):
        # Process commands and relay to appropriate actuators
        self.get_logger().info(f'Received commands: {msg.data}')
```

The command data flow pattern:
1. High-level planners generate desired joint positions/velocities
2. Commands are published to `/joint_commands` or similar topics
3. A command relay node receives and processes the commands
4. Individual joint controllers receive specific commands
5. Actuators execute the commands and provide feedback

#### Sensor Fusion Data Flow
Multiple sensors provide data that is combined for better situational awareness:

```python
from sensor_msgs.msg import Imu, LaserScan
from geometry_msgs.msg import Twist

class SensorFusionNode(Node):
    def __init__(self):
        super().__init__('sensor_fusion')

        # Multiple sensor subscribers
        self.imu_sub = self.create_subscription(Imu, 'imu/data', self.imu_callback, 10)
        self.laser_sub = self.create_subscription(LaserScan, 'scan', self.laser_callback, 10)

        # Combined output publisher
        self.fused_data_pub = self.create_publisher(Twist, 'fused_sensor_data', 10)

        # Store sensor data
        self.imu_data = None
        self.laser_data = None

    def imu_callback(self, msg):
        self.imu_data = msg
        self.fuse_sensors_if_ready()

    def laser_callback(self, msg):
        self.laser_data = msg
        self.fuse_sensors_if_ready()

    def fuse_sensors_if_ready(self):
        if self.imu_data and self.laser_data:
            # Combine sensor data into a single representation
            fused_msg = self.combine_sensor_data()
            self.fused_data_pub.publish(fused_msg)

    def combine_sensor_data(self):
        # Implement sensor fusion algorithm
        twist_msg = Twist()
        # Combine IMU orientation with laser obstacle data
        return twist_msg
```

### Quality of Service in Data Flow

Data flow behavior can be controlled using Quality of Service (QoS) settings:

```python
from rclpy.qos import QoSProfile, ReliabilityPolicy, DurabilityPolicy

# For critical control data (e.g., emergency stop)
critical_qos = QoSProfile(
    depth=1,
    reliability=ReliabilityPolicy.RELIABLE,
    durability=DurabilityPolicy.VOLATILE
)

# For sensor data where latest value is most important
sensor_qos = QoSProfile(
    depth=5,
    reliability=ReliabilityPolicy.BEST_EFFORT,
    durability=DurabilityPolicy.VOLATILE
)
```

These QoS settings affect how data flows through the system, ensuring critical data is reliably delivered while allowing less critical data to be dropped when necessary.

## Best Practices

1. **Use descriptive names** for nodes, topics, and services
2. **Match QoS settings** between publishers and subscribers
3. **Handle exceptions** gracefully in callbacks
4. **Use appropriate message types** from standard ROS packages when possible
5. **Design for modularity** - keep nodes focused on single responsibilities

## Summary

Nodes, topics, and services form the backbone of ROS 2 communication:

- **Nodes** are computational units that perform specific tasks
- **Topics** enable asynchronous publish-subscribe communication
- **Services** provide synchronous request-response communication
- **QoS settings** control communication behavior and reliability

These concepts are fundamental to creating robust humanoid control systems.

## References

Open Robotics. (2023). *Topics*. ROS Documentation. https://docs.ros.org/en/rolling/Concepts/About-Topics.html

Open Robotics. (2023). *Services*. ROS Documentation. https://docs.ros.org/en/rolling/Concepts/About-Services.html

Suzuki, K., et al. (2021). *Design patterns for robot software development using ROS 2*. Journal of Software Engineering for Robotics, 12(1), 45-62.