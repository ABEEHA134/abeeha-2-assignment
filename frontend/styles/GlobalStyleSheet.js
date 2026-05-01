import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "transparent", 
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#0c0b0b",
  },

  text: {
    fontSize: 16,
    marginBottom: 10,
    color: "#060505",
  },

  input: {
    width: "100%",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,

    backgroundColor: "#d79bc5", 
    borderWidth: 1,
    
    fontSize: 15,
  },
  link: {
  marginTop: 15,
  textAlign: "center",
  color: "#000000",
  fontWeight: "bold",
},
  button: {
    width: "100%",
    padding: 15,
    borderRadius: 15,
    marginTop: 10,

    backgroundColor: "#d594b9",
    alignItems: "center",

   
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0a0808",
  },
});