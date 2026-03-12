import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, SafeAreaView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const Home = () => {
  const today = new Date().toISOString().split('T')[0];

  const history = AttendanceData.filter(item => item.date < today);
  const upcoming = AttendanceData.filter(item => item.date >= today);
  const present = history.filter(item => item.status === "Present").length;
  const absent = history.filter(item => item.status === "Absent").length;


  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View>
        <Text style={styles.couse}>{item.course}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>

      {item.date < today && (
        <View style={styles.status}>
          <MaterialIcons name={item.status === "Present" ? "check" : "remove"} size={20} color={item.status === "Present" ? "green" : "red"} />

        <Text style={item.status === "Present" ? styles.present : styles.absent}>
          {item.status}

        </Text>
      </View>
      )}

    </View>
  );
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Attendance App</Text>

        <View style={styles.card}>
          <View style={styles.icon}>
            <MaterialIcons name="person" size={40} color="#555" />
          </View>

          <View>
            <Text style={styles.name}>Erlangga Pratama Sidiq</Text>
            <Text>NIM : 0920240021</Text>
            <Text>Class : Rekayasa Perangkat Lunak-2B</Text>
          </View>
        </View>

        <View style={styles.classCard}>
          <Text style={styles.subtitle}>Today's Class</Text>
          <Text>Mobile Programming</Text>
          <Text>08:00 AM - 10:00 AM</Text>
          <Text>Lab 3</Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>CHECK IN</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.classCard}>
          <Text style={styles.subtitle}>Upcoming Class</Text>
          <FlatList
            data={upcoming.slice(0, 3)}
            renderItem={renderItem}
            keyExtractor={item => item.id.toString()}
          />
        </View>

        <View style={styles.classCard}>
          <Text style={styles.subtitle}>Attendance History</Text>
          <FlatList
            data={history}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            scrollEnabled={false}
          />
        </View>

        <View style={styles.classCard}>
          <Text style={styles.subtitle}>Attendance History</Text>
          <Text>Total Present: {present}</Text>
          <Text>Total Absent: {absent}</Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const AttendanceData = [
  { id: 1, course: "Mobile Programming", date: "2026-03-01", status: "Present" },
  { id: 2, course: "Database Systems", date: "2026-03-02", status: "Present" },
  { id: 3, course: "Operating Systems", date: "2026-03-03", status: "Absent" },
  { id: 4, course: "Computer Networks", date: "2026-03-04", status: "Present" },
  { id: 5, course: "Software Engineering", date: "2026-03-05", status: "Present" },
  { id: 6, course: "Data Structures", date: "2026-03-06", status: "Absent" },
  { id: 7, course: "Algorithms", date: "2026-03-07", status: "Present" },
  { id: 8, course: "Artificial Intelligence", date: "2026-03-08", status: "Present" },
  { id: 9, course: "Cloud Computing", date: "2026-03-09", status: "Present" },
  { id: 10, course: "Cyber Security", date: "2026-03-10", status: "Present" },
  { id: 11, course: "Web Development", date: "2026-03-11", status: "Present" },
  { id: 12, course: "Human-Computer Interaction", date: "2026-03-12", status: "Absent" },
  { id: 13, course: "Discrete Mathematics", date: "2026-03-13", status: "Present" },
  { id: 14, course: "Machine Learning", date: "2026-03-14", status: "Present" },
  { id: 15, course: "Digital Logic", date: "2026-03-15", status: "Present" },
  { id: 16, course: "Compilers", date: "2026-03-16", status: "Absent" },
  { id: 17, course: "Mobile Programming", date: "2026-03-17", status: "Present" },
  { id: 18, course: "Database Systems", date: "2026-03-18", status: "Present" },
  { id: 19, course: "Operating Systems", date: "2026-03-19", status: "Present" },
  { id: 20, course: "Computer Networks", date: "2026-03-20", status: "Present" },
]

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  icon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#eee",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
  },

  classCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  button: {
    marginTop: 15,
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
  },

  content: {
    padding: 20,
    paddingBottom: 40,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },

  couse: {
    fontSize: 16,
  },

  date: {
    fontSize: 12,
    color: "gray",
  },

  present: {
    color: "green",
    fontWeight: "bold",
  },

  absent: {
    color: "red",
    fontWeight: "bold",
  },

  status: {
    flexDirection: "row",
    alignItems: "center",
  },
});
