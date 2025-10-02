import { Phone } from "@/components/interface/phone.interface";
import React, { useState } from "react";

interface InitialContext {
  isShowForm: boolean;
  onOpenForm?: () => void;
  onHiddenForm?: () => void;
  onAddPhoneBook?: (phoneBookValues: Phone) => void;
  onDeletePhoneBook?: (id: string) => void;
  onEditPhoneBook?: (phoneBookValues: Phone) => void;
  phoneBooks?: Phone[];
}

export const PhoneContext = React.createContext<InitialContext>({
  isShowForm: false,
});

const PhoneBookProvider = ({ children }: { children: React.ReactNode }) => {
  const [isShowForm, setIsShowForm] = useState<boolean>(false);
  const [phoneBooks, setPhoneBooks] = useState<Phone[]>([]);

  const onOpenForm = () => {
    setIsShowForm(true);
  };

  const onHiddenForm = () => {
    setIsShowForm(false);
  };

  const onAddPhoneBook = (phoneBookValues: Phone) => {
    const newPhone = { ...phoneBookValues, id: Date.now().toString() };
    setPhoneBooks([...phoneBooks, newPhone]);
    setIsShowForm(false);
  };

  const onDeletePhoneBook = (id: string) => {
    setPhoneBooks(phoneBooks.filter((p) => p.id !== id));
  };

  const onEditPhoneBook = (phoneBookValues: Phone) => {
    setPhoneBooks(
      phoneBooks.map((p) =>
        p.id === phoneBookValues.id ? { ...p, ...phoneBookValues } : p
      )
    );
    setIsShowForm(false);
  };

  return (
    <PhoneContext.Provider
      value={{
        isShowForm,
        onOpenForm,
        onHiddenForm,
        onAddPhoneBook,
        onDeletePhoneBook,
        onEditPhoneBook,
        phoneBooks,
      }}
    >
      {children}
    </PhoneContext.Provider>
  );
};

export default PhoneBookProvider;