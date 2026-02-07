import { View, TextInput, Button, StyleSheet, Text, FlatList, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

type Book = {
    id: string,
    name: string,
    price: string
}

export default function Home() {

    const [allBook, setAllBook] = useState<Book[]>([])

    useEffect(() => {
        loadBook()
    }, [allBook]) // ระวัง: ในโปรเจกต์จริงถ้า setAllBook ตลอดเวลาอาจเกิด loop ได้ครับ

    async function loadBook() {
        const data = await AsyncStorage.getItem("book")
        if (data !== null) {
            setAllBook(JSON.parse(data))
        }
    }

    async function removeBook(id: string) {
        const newBook = allBook.filter((book) => book.id !== id)
        await AsyncStorage.setItem("book", JSON.stringify(newBook))
        setAllBook(newBook) // อัปเดต state ทันทีเพื่อให้ UI เปลี่ยนตาม
    }

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>คลังหนังสือของฉัน</Text>
            
            <FlatList
                data={allBook}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.bookInfo}>
                            <Text style={styles.idText}>#ID: {item.id}</Text>
                            <Text style={styles.nameText}>{item.name}</Text>
                            <Text style={styles.priceText}>{item.price} บาท</Text>
                        </View>
                        
                        <TouchableOpacity 
                            style={styles.deleteButton} 
                            onPress={() => removeBook(item.id)}
                        >
                            <Text style={styles.deleteButtonText}>ลบ</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8F9FA", // สีพื้นหลังเทาอ่อนๆ สบายตา
        paddingTop: 60,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#2D3436",
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 15,
        padding: 20,
        marginBottom: 15,
        flexDirection: "row", // จัดวางแนวนอน
        alignItems: "center",
        justifyContent: "space-between",
        // เงาสำหรับ iOS
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        // เงาสำหรับ Android
        elevation: 4,
    },
    bookInfo: {
        flex: 1, // กินพื้นที่ที่เหลือทางซ้าย
    },
    idText: {
        fontSize: 12,
        color: "#A0A0A0",
        marginBottom: 4,
    },
    nameText: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#2D3436",
    },
    priceText: {
        fontSize: 16,
        color: "#00B894", // สีเขียวดูเป็นราคา
        fontWeight: "600",
        marginTop: 4,
    },
    deleteButton: {
        backgroundColor: "#FF7675",
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 10,
    },
    deleteButtonText: {
        color: "#FFFFFF",
        fontWeight: "bold",
        fontSize: 14,
    }
    
})