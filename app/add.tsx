import { View, TextInput, StyleSheet, Text, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

export default function Add() {
    type Book = {
        id: string,
        name: string,
        price: string
    }

    const [bookName, setBookName] = useState("")
    const [bookPrice, setBookPrice] = useState("")
    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, []) // แก้จาก [addBook] เป็น []

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if (data !== null) {
            setAllBook(JSON.parse(data))
        }
    }

    async function addBook() {
        if (!bookName || !bookPrice) return alert("กรุณากรอกข้อมูลให้ครบ");

        const book = {
            id: Date.now().toString(),
            name: bookName,
            price: bookPrice
        }

        const newBook = [...allBook, book]
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook)

        setBookName("")
        setBookPrice("")
        alert("บันทึกสำเร็จ!")
    }

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={myStyle.container}
        >
            <View style={myStyle.card}>
                <Text style={myStyle.header}>เพิ่มหนังสือใหม่</Text>

                <View style={myStyle.inputGroup}>
                    <Text style={myStyle.label}>ชื่อหนังสือ</Text>
                    <TextInput
                        value={bookName}
                        onChangeText={setBookName}
                        placeholder="ระบุชื่อหนังสือ"
                        style={myStyle.input}
                    />
                </View>

                <View style={myStyle.inputGroup}>
                    <Text style={myStyle.label}>ราคา (บาท)</Text>
                    <TextInput
                        value={bookPrice}
                        onChangeText={setBookPrice}
                        placeholder="0.00"
                        keyboardType="numeric" // ทำให้พิมพ์ตัวเลขง่ายขึ้น
                        style={myStyle.input}
                    />
                </View>

                <TouchableOpacity style={myStyle.saveButton} onPress={addBook}>
                    <Text style={myStyle.saveButtonText}>บันทึกข้อมูล</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    )
}

const myStyle = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F0F2F5",
        justifyContent: "center",
        padding: 20,
    },
    card: {
        backgroundColor: "#FFF",
        borderRadius: 20,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    header: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#333",
        marginBottom: 20,
        textAlign: "center",
    },
    inputGroup: {
        marginBottom: 15,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#666",
        marginBottom: 8,
    },
    input: {
        backgroundColor: "#F9F9F9",
        borderWidth: 1,
        borderColor: "#DDD",
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 16,
    },
    saveButton: {
        backgroundColor: "#007AFF",
        borderRadius: 12,
        paddingVertical: 15,
        marginTop: 10,
        alignItems: "center",
    },
    saveButtonText: {
        color: "#FFF",
        fontSize: 18,
        fontWeight: "bold",
    }
})