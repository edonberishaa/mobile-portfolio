import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Linking,
  TouchableOpacity,
} from "react-native";

const myData = {
  name: "Edon Berisha",
  jobTitle: "Full-Stack Engineer",
  bio: "Highly disciplined and detail-oriented developer specializing in Python, C#",
  profileImage: require("./assets/edon.jpg"),
  contact: {
    email: "edonberisha52@gmail.com",
    linkedin: "https://linkedin.com/in/edonberisha",
    github: "https://github.com/edonberishaa",
  },
  skills: ["React Native", "React", "Python", "C#", "ASP.NET", "REST APIs"],
};

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image style={styles.profilePic} source={myData.profileImage} />
        <Text style={styles.name}>{myData.name}</Text>
        <Text style={styles.jobTitle}>{myData.jobTitle}</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bio}>{myData.bio}</Text>

        <Text style={styles.sectionTitle}>Key Skills</Text>

        <View style={styles.skillsContainer}>
          {myData.skills.map((skill, index) => (
            <Text key={index} style={styles.skillBadge}>
              {skill}
            </Text>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Connect</Text>
        <View style={styles.contactContainer}>
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => Linking.openURL(`mailto:${myData.contact.email}`)}
          >
            <Text style={styles.contactButtonText}> Email</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => Linking.openURL(myData.contact.linkedin)}
          >
            <Text style={styles.contactButtonText}>🔗 LinkedIn</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.contactButton}
            onPress={() => Linking.openURL(myData.contact.github)}
          >
            <Text style={styles.contactButtonText}>🐙 GitHub</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#3498db",
    padding: 30,
    alignItems: "center",
    paddingTop: 60,
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderColor: "#fff",
    borderWidth: 4,
    marginBottom: 15,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  jobTitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
    fontStyle: "italic",
  },
  body: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginTop: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingBottom: 5,
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
  },
  skillBadge: {
    backgroundColor: "#e74c3c", // Red accent
    color: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 8,
    fontWeight: "600",
    fontSize: 14,
  },
  contactContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 30,
  },
  contactButton: {
    flex: 1,
    marginHorizontal: 5,
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#2ecc71",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  contactButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
