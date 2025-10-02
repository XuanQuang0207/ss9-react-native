import { PhoneContext } from "@/context/PhoneBookContext";
import React, { useContext } from "react";
import { StyleSheet, View } from "react-native";
import PhoneBookItem from "./PhoneBookItem";

export default function ListPhoneBook() {
  const { phoneBooks } = useContext(PhoneContext);

  return (
    <View style={styles.list}>
      {phoneBooks && phoneBooks.map((p) => <PhoneBookItem key={p.id} phone={p} />)}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
  },
});