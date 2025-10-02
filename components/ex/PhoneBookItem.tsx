import { Phone } from "@/components/interface/phone.interface";
import { PhoneContext } from "@/context/PhoneBookContext";
import React, { useContext } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function PhoneBookItem({ phone }: { phone: Phone }) {
  const { onDeletePhoneBook } = useContext(PhoneContext);

  return (
    <View style={styles.item}>
      <Text>{phone.fullName}</Text>
      <Text>{phone.phoneNumber}</Text>
      {phone.email && <Text>{phone.email}</Text>}
      <View style={styles.action}>
        <Button
          title="Xóa"
          color="red"
          onPress={() => onDeletePhoneBook && phone.id && onDeletePhoneBook(phone.id)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    borderWidth: 1,
    borderColor: "#dadada",
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 8,
  },
  action: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
});