import React, { useMemo, useState } from "react";
import { SafeAreaView, ScrollView, View, Text, TextInput, Pressable, StyleSheet, StatusBar } from "react-native";

const jobs = [
  {id:"101",category:"Design",title:"Create a modern business logo",description:"Design a clean, memorable logo and provide editable source files.",budget:120,posted:"2 hours ago"},
  {id:"102",category:"Writing",title:"Write SEO articles for a travel website",description:"Write two original, well-researched articles with clear headings.",budget:80,posted:"5 hours ago"},
  {id:"103",category:"Development",title:"Build a responsive landing page",description:"Create a responsive landing page with a contact form and polished layout.",budget:450,posted:"Yesterday"},
  {id:"104",category:"Video",title:"Edit short-form social videos",description:"Edit five vertical clips with captions, transitions and clean audio.",budget:150,posted:"Yesterday"}
];

export default function App() {
  const [query,setQuery]=useState("");
  const [message,setMessage]=useState("");
  const filtered=useMemo(()=>jobs.filter(j=>(j.title+" "+j.category+" "+j.description).toLowerCase().includes(query.toLowerCase())),[query]);
  return <SafeAreaView style={s.safe}><StatusBar barStyle="dark-content"/><ScrollView contentContainerStyle={s.container}>
    <View style={s.nav}><Text style={s.logo}>Gig<Text style={{color:"#2878ee"}}>Connect</Text></Text><Text style={s.pill}>WORLDWIDE</Text></View>
    <View style={s.hero}><Text style={s.eyebrow}>GLOBAL FREELANCE MARKETPLACE</Text><Text style={s.heroTitle}>Find work.{"\n"}Hire talent.{"\n"}Get paid.</Text><Text style={s.heroText}>Discover remote projects and connect with skilled people around the world.</Text></View>
    <Text style={s.heading}>Find your next opportunity</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search jobs or skills..." placeholderTextColor="#8792a5" style={s.search}/>
    <View style={s.row}><Text style={s.heading}>Featured jobs</Text><Text style={s.muted}>{filtered.length} listings</Text></View>
    {filtered.map(job=><View key={job.id} style={s.card}><View style={s.row}><Text style={s.category}>{job.category}</Text><Text style={s.muted}>{job.posted}</Text></View><Text style={s.jobTitle}>{job.title}</Text><Text style={s.description}>{job.description}</Text><View style={s.row}><Text style={s.budget}>${job.budget} USD</Text><Pressable style={s.button} onPress={()=>setMessage("Applications are demo-only until secure account and API services are connected.")}><Text style={s.buttonText}>View / Apply</Text></Pressable></View></View>)}
    <View style={s.note}><Text style={s.noteTitle}>Payments & protection</Text><Text style={s.description}>USD is the marketplace display currency. Kenyan M-PESA checkout will use KES quotes. Live checkout and freelancer payouts are not enabled in this preview.</Text></View>
    {message!=="" && <Pressable onPress={()=>setMessage("")} style={s.toast}><Text style={{color:"#fff"}}>{message}  ·  Tap to close</Text></Pressable>}
    <Text style={s.footer}>© GigConnect · Marketplace preview</Text>
  </ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:"#f7f8fb"},container:{padding:18,paddingBottom:40},nav:{height:54,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},logo:{fontSize:23,fontWeight:"900",color:"#172b55"},pill:{fontSize:10,fontWeight:"800",color:"#2866bd",backgroundColor:"#e8f1ff",padding:8,borderRadius:20},hero:{backgroundColor:"#142f5b",borderRadius:20,padding:24,marginTop:12,marginBottom:26},eyebrow:{color:"#9fc5ff",fontSize:10,fontWeight:"800",letterSpacing:1},heroTitle:{color:"#fff",fontSize:42,fontWeight:"900",lineHeight:45,marginTop:16},heroText:{color:"#dce9ff",fontSize:15,lineHeight:23,marginTop:12},heading:{fontSize:20,fontWeight:"850",color:"#172033",marginBottom:12},search:{height:52,borderRadius:12,backgroundColor:"#fff",paddingHorizontal:15,borderWidth:1,borderColor:"#e5e9f0",marginBottom:22,fontSize:15},row:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},muted:{color:"#7a869a",fontSize:12},card:{backgroundColor:"#fff",borderWidth:1,borderColor:"#e6eaf1",borderRadius:16,padding:17,marginBottom:13},category:{color:"#2866bd",backgroundColor:"#edf4ff",overflow:"hidden",paddingHorizontal:10,paddingVertical:6,borderRadius:20,fontSize:11,fontWeight:"800"},jobTitle:{fontSize:18,fontWeight:"800",color:"#172033",marginTop:14},description:{color:"#68758b",fontSize:13,lineHeight:20,marginTop:7,marginBottom:16},budget:{fontSize:18,fontWeight:"900",color:"#172033"},button:{backgroundColor:"#216de5",paddingHorizontal:14,paddingVertical:11,borderRadius:10},buttonText:{color:"#fff",fontWeight:"800",fontSize:12},note:{backgroundColor:"#eef3fc",padding:18,borderRadius:15,marginTop:12},noteTitle:{fontSize:16,fontWeight:"850",color:"#1e5bb7",marginBottom:7},toast:{backgroundColor:"#172033",padding:14,borderRadius:12,marginTop:15},footer:{textAlign:"center",color:"#8a94a5",fontSize:11,marginTop:28}
});
