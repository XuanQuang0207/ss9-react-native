import Form from "@/components/ex/Form";
import Header from "@/components/ex/Header";
import ListPhoneBook from "@/components/ex/ListPhoneBook";
import PhoneBookProvider from "@/context/PhoneBookContext";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PhoneBook() {
  return (
    <SafeAreaView style={styles.container}>
        <PhoneBookProvider>
            <View>
                <Header />
                <ListPhoneBook />
            </View>
            <Form />
        </PhoneBookProvider>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    height: "100%",
  },
});