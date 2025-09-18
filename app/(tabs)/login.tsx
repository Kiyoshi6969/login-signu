import { useRouter } from "expo-router"; // Import useRouter for navigation
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Login() {
  const router = useRouter(); // Initialize the router

  const handleLogin = () => {
    router.push("/dashBoard"); // Navigate to the Dashboard
  };

  const handleSignupRedirect = () => {
    router.push("/signup"); // Navigate to the Signup page
  };

  const handleGoBack = () => {
    router.push("/"); // Navigate back to the index page
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Username or Email" 
        placeholderTextColor="#ccc" 
      />
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        secureTextEntry 
        placeholderTextColor="#ccc" 
      />
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <Text style={styles.signupText}>
        Don't have an account? 
        <TouchableOpacity onPress={handleSignupRedirect}>
          <Text style={styles.signupLink}> Signup</Text>
        </TouchableOpacity>
      </Text>
      <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
        <Text style={styles.backButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#FF6666", 
    padding: 20 
  },
  title: { 
    fontSize: 24, 
    marginBottom: 20, 
    color: "#fff" 
  },
  input: { 
    width: "100%", 
    padding: 10, 
    marginVertical: 10, 
    borderRadius: 5, 
    backgroundColor: "#fff", 
    color: "#000" 
  },
  button: { 
    marginTop: 20, 
    padding: 10, 
    backgroundColor: "red", 
    borderRadius: 5, 
    alignItems: "center", 
    width: "100%" 
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "bold" 
  },
  signupText: { 
    marginTop: 20, 
    color: "#fff" 
  },
  signupLink: { 
    color: "#fff", 
    fontWeight: "bold" 
  },
  backButton: { 
    marginTop: 20, 
    padding: 10, 
    backgroundColor: "blue", 
    borderRadius: 5, 
    alignItems: "center", 
    width: "100%" 
  },
  backButtonText: { 
    color: "#fff", 
    fontWeight: "bold" 
  },
});