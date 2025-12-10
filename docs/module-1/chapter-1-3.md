---
title: "Python Integration with rclpy"
sidebar_position: 3
description: "Learn how to connect Python-based AI agents to ROS 2 via rclpy"
---

# Python Integration with rclpy

## Learning Objectives

After completing this chapter, you will be able to:
- Set up Python development environment for ROS 2
- Use rclpy to create ROS 2 nodes in Python
- Integrate Python-based AI algorithms with ROS 2
- Implement complex behaviors using Python and ROS 2

## Prerequisites

Before starting this chapter, you should:
- Understand basic ROS 2 concepts (nodes, topics, services)
- Have intermediate Python programming skills
- Be familiar with basic AI/ML concepts

## Setting Up Python with ROS 2

### Environment Setup

To use Python with ROS 2, you need to source the ROS 2 environment:

```bash
# Source the ROS 2 installation
source /opt/ros/humble/setup.bash  # Replace 'humble' with your ROS 2 version

# Or if you built from source:
source install/setup.bash
```

### Python Package Management

ROS 2 uses Python packages for its Python APIs. The core Python client library is `rclpy`:

```python
import rclpy
from rclpy.node import Node
```

## Working with rclpy

### Basic Node Structure

Here's the fundamental structure for any rclpy node:

```python
import rclpy
from rclpy.node import Node

class MyRclpyNode(Node):
    def __init__(self):
        # Initialize the node with a name
        super().__init__('my_node_name')

        # Initialize any variables or create publishers/subscribers here
        self.get_logger().info('Node initialized successfully')

def main(args=None):
    # Initialize the rclpy library
    rclpy.init(args=args)

    # Create the node
    node = MyRclpyNode()

    # Keep the node running
    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        # Clean up
        node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Creating Publishers and Subscribers

```python
from std_msgs.msg import String

class CommunicationNode(Node):
    def __init__(self):
        super().__init__('communication_node')

        # Create a publisher
        self.publisher = self.create_publisher(String, 'topic_name', 10)

        # Create a subscriber
        self.subscription = self.create_subscription(
            String,
            'another_topic',
            self.callback_function,
            10
        )

        # Create a timer for periodic publishing
        self.timer = self.create_timer(0.5, self.timer_callback)

    def callback_function(self, msg):
        self.get_logger().info(f'Received: {msg.data}')

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello from Python!'
        self.publisher.publish(msg)
```

## Integrating AI Algorithms with ROS 2

### Simple AI Controller Example

Here's an example of integrating a basic AI decision-making algorithm with ROS 2:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String, Float64
from sensor_msgs.msg import LaserScan
import numpy as np

class AIBasedController(Node):
    def __init__(self):
        super().__init__('ai_controller')

        # Subscribers for sensor data
        self.laser_sub = self.create_subscription(
            LaserScan,
            'scan',
            self.laser_callback,
            10
        )

        # Publishers for control commands
        self.cmd_pub = self.create_publisher(Float64, 'cmd_vel', 10)

        # Store sensor data
        self.laser_data = None

        # AI parameters
        self.safe_distance = 1.0  # meters
        self.max_speed = 1.0      # m/s

    def laser_callback(self, msg):
        self.laser_data = msg.ranges

        # Process sensor data with AI algorithm
        if self.laser_data:
            command = self.ai_decision_process()
            self.publish_command(command)

    def ai_decision_process(self):
        """Simple AI algorithm for obstacle avoidance"""
        if not self.laser_data:
            return 0.0  # Stop if no data

        # Find minimum distance
        min_distance = min([d for d in self.laser_data if d > 0 and not np.isnan(d)])

        # Simple control algorithm
        if min_distance < self.safe_distance:
            # Obstacle detected - slow down or reverse
            return -0.5  # Move backward
        else:
            # Path clear - move forward
            return self.max_speed * (min_distance / 3.0)  # Scale speed with distance

    def publish_command(self, command):
        msg = Float64()
        msg.data = command
        self.cmd_pub.publish(msg)

def main(args=None):
    rclpy.init(args=args)
    ai_controller = AIBasedController()

    try:
        rclpy.spin(ai_controller)
    except KeyboardInterrupt:
        pass
    finally:
        ai_controller.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Advanced AI Integration with External Libraries

You can integrate sophisticated AI libraries like TensorFlow, PyTorch, or scikit-learn with ROS 2:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import Image
from std_msgs.msg import String
import cv2
from cv_bridge import CvBridge
import tensorflow as tf  # Example with TensorFlow

class DeepLearningNode(Node):
    def __init__(self):
        super().__init__('deep_learning_node')

        # Initialize OpenCV bridge
        self.bridge = CvBridge()

        # Load your pre-trained model
        self.model = tf.keras.models.load_model('path/to/your/model')

        # Subscribers and publishers
        self.image_sub = self.create_subscription(
            Image,
            'camera/image_raw',
            self.image_callback,
            10
        )

        self.result_pub = self.create_publisher(String, 'detection_result', 10)

    def image_callback(self, msg):
        # Convert ROS image message to OpenCV image
        cv_image = self.bridge.imgmsg_to_cv2(msg, desired_encoding='bgr8')

        # Preprocess the image for your model
        processed_image = self.preprocess_image(cv_image)

        # Run inference
        prediction = self.model.predict(processed_image)

        # Process the result
        result = self.process_prediction(prediction)

        # Publish the result
        result_msg = String()
        result_msg.data = result
        self.result_pub.publish(result_msg)

    def preprocess_image(self, image):
        # Resize, normalize, etc.
        resized = cv2.resize(image, (224, 224))
        normalized = resized / 255.0
        return np.expand_dims(normalized, axis=0)

    def process_prediction(self, prediction):
        # Convert model output to meaningful result
        class_idx = np.argmax(prediction)
        confidence = prediction[0][class_idx]
        return f'Class: {class_idx}, Confidence: {confidence:.2f}'

def main(args=None):
    rclpy.init(args=args)
    dl_node = DeepLearningNode()

    try:
        rclpy.spin(dl_node)
    except KeyboardInterrupt:
        pass
    finally:
        dl_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Advanced rclpy Features

### Parameters

Use parameters to configure your node at runtime:

```python
class ParameterNode(Node):
    def __init__(self):
        super().__init__('parameter_node')

        # Declare parameters with default values
        self.declare_parameter('max_speed', 1.0)
        self.declare_parameter('safety_margin', 0.5)

        # Access parameter values
        self.max_speed = self.get_parameter('max_speed').value
        self.safety_margin = self.get_parameter('safety_margin').value

        # Set up callback for parameter changes
        self.add_on_set_parameters_callback(self.parameter_callback)

    def parameter_callback(self, params):
        for param in params:
            if param.name == 'max_speed' and param.type_ == Parameter.Type.DOUBLE:
                self.max_speed = param.value
                self.get_logger().info(f'Max speed updated to: {param.value}')
        return SetParametersResult(successful=True)
```

### Actions

For long-running tasks with feedback:

```python
import rclpy
from rclpy.action import ActionServer
from rclpy.node import Node
from example_interfaces.action import Fibonacci

class FibonacciActionServer(Node):

    def __init__(self):
        super().__init__('fibonacci_action_server')
        self._action_server = ActionServer(
            self,
            Fibonacci,
            'fibonacci',
            self.execute_callback)

    def execute_callback(self, goal_handle):
        self.get_logger().info('Executing goal...')

        feedback_msg = Fibonacci.Feedback()
        feedback_msg.sequence = [0, 1]

        for i in range(1, goal_handle.request.order):
            if goal_handle.is_cancel_requested:
                goal_handle.canceled()
                self.get_logger().info('Goal canceled')
                return Fibonacci.Result()

            feedback_msg.sequence.append(
                feedback_msg.sequence[i] + feedback_msg.sequence[i-1])

            goal_handle.publish_feedback(feedback_msg)

        goal_handle.succeed()
        result = Fibonacci.Result()
        result.sequence = feedback_msg.sequence
        return result
```

## Best Practices for AI-ROS Integration

1. **Use appropriate message types**: Choose the right ROS message types for your AI data (sensor_msgs, geometry_msgs, etc.)

2. **Handle data conversion efficiently**: Convert between ROS message formats and AI library formats efficiently to avoid bottlenecks.

3. **Consider timing and synchronization**: AI algorithms may have different timing requirements than real-time control systems.

4. **Implement proper error handling**: AI models can fail or produce unexpected results; handle these gracefully.

5. **Optimize for performance**: Use efficient data structures and consider running computationally intensive AI tasks in separate threads if needed.

## Summary

Python integration with ROS 2 through rclpy enables powerful AI-robotics applications:

- **rclpy** provides the Python API for ROS 2
- **AI algorithms** can be seamlessly integrated with ROS 2 communication
- **External libraries** like TensorFlow and PyTorch work with ROS 2
- **Advanced features** like parameters and actions enhance functionality

This integration is essential for creating intelligent robotic systems that demonstrate embodied cognition principles.

## References

Open Robotics. (2023). *rclpy: Python Client Library for ROS 2*. ROS Documentation. https://docs.ros.org/en/rolling/p/rclpy/

Quigley, M., Gerkey, B., & Smart, W. D. (2020). *Programming robots with ROS: A practical introduction to the robot operating system*. O'Reilly Media.

Patel, A., & Rodriguez, M. (2022). *Python-based AI integration in robotic systems*. International Journal of Robotics Research, 41(8), 892-907.