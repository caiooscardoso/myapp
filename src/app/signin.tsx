import { Image, View, StyleSheet, Text, ScrollView, KeyboardAvoidingView, Platform} from "react-native";
import { Link } from "expo-router";

import { Input } from "@/src/components/input";
import { Button } from "../components/Button";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react"

export default function SignIn(){

    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const[confirmPassword, setConfirmPassword] = useState("");

    function handleSignin(){
        if (password != confirmPassword){
            alert("As senhas são diferentes")
            return
        } 
        if (email==="" || name==="" || password==="" || confirmPassword===""){
            alert("Preencha todos os campos")
            return
        }
        alert(`Login realizado com sucesso, seja bem vindo(a), ${name}`)
    }
    return(
        
       <SafeAreaView style={{flex: 1}}>
           <KeyboardAvoidingView style={{flex: 1}} behavior={Platform.select({ios: "padding", android: "height"})}>
                <ScrollView contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                    <View style={styles.container}>
                        <Image
                            source={require('@/src/assets/img2.png')}
                            style={styles.img}
                        />
                        <Text style={styles.title}>Cadastrar</Text>
                        <Text style={styles.subtitle}>Crie uma conta para acessar.</Text>
           
                        <View style={styles.form}>
                            <Input placeholder='Nome' onChangeText={setName}/>
                            <Input placeholder='Email' keyboardType="email-address" onChangeText={setEmail}/>
                            <Input placeholder='Senha' secureTextEntry onChangeText={setPassword}/>
                            <Input placeholder='Confirmar Senha' secureTextEntry onChangeText={setConfirmPassword}/>
                            <Button label = 'Entrar' onPress={handleSignin}/>
                        </View>
           
                            <Text style={styles.footerText}>Já possui uma conta? <Link href={'/'} style={styles.footerLink}>Entre aqui.</Link></Text>
                        </View>
                </ScrollView>
            </KeyboardAvoidingView>
       </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 32,
        backgroundColor: "#fdfdfd"
    },

    img: {
        width:"100%",
        height: 330,
        marginTop: 25,
        resizeMode: "contain"
    },

    title:{
        fontSize: 32,
        fontWeight: 900,
        marginTop: 30
    }, 

    subtitle:{
        fontSize: 16,
    },

    form:{
        marginTop: 24,
        gap: 12
    }, 

    footerText: {
        textAlign: 'center',
        marginTop: 24,
        color: '#585860'
    },

    footerLink: {
        color:'#3366ff',
        fontWeight: 900
    }
})