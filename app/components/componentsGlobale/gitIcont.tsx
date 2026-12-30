import useThemeColors from "@/app/hooks/useThemeColors";
import { Image, StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";

import IconMenu from "@/app/assets/icons/iconHead.svg";
import IconFlech  from "@/app/assets/icons/iconFleshe.svg";
import IconFavorit  from "@/app/assets/icons/iconFavorite.svg";
import IconProfile  from "@/app/assets/icons/iconProfile.svg";
import IconAdd from "@/app/assets/icons/icon+.svg";
import IconMoin from "@/app/assets/icons/icon-.svg";
import IconCoffe from "@/app/assets/icons/icon2Pills.svg";
import IconBean from "@/app/assets/icons/icon1Pills.svg";
import IconCancel from "@/app/assets/icons/iconCancel.svg";
import IconMilk from "@/app/assets/icons/iconDrop.svg";
import IconHome from "@/app/assets/icons/iconHome.svg";
import IconNotification from "@/app/assets/icons/iconNotification.svg";
import IconPosition from "@/app/assets/icons/iconPosition.svg";
import IconSerche from "@/app/assets/icons/iconSerche.svg";
import IconStar from "@/app/assets/icons/iconStart.svg";
import IconStor from "@/app/assets/icons/iconStror.svg";
import IconVisa from "@/app/assets/icons/iconVisa.svg";
import IconWallet from "@/app/assets/icons/iconWallet.svg";
import IconPayment from "@/app/assets/icons/iconPayment.svg";
import IconGogglePay from "@/app/assets/icons/iconGooglePay.svg";
import IconAmazonPay from "@/app/assets/icons/iconAmazonPay.svg";
import IconApplePay from "@/app/assets/icons/iconApplePay.svg";

import { icons } from "@/app/styles/types";



type PropsGetIcon= {
    icon? : keyof typeof icons,
    width? : number,
    height? : number,
    color? : string,
}

 
export default function GetIcon({icon="menu",width = 13,height = 13 ,color}:PropsGetIcon ){
    const colors = useThemeColors();
    color = color??colors.graie;
    const styles = StyleSheet.create({
            image : {
                width : 30, 
                height : 30,
            }
        })
    switch(icon){
        case icons.wallet :
            return <IconWallet width={width} height={height} fill={color} />
        case icons.visa :
            return <IconVisa width={width} height={height} fill={color} />
        case icons.stor :
            return <IconStor width={width} height={height} fill={color} />
        case icons.star :
            return <IconStar width={width} height={height} fill={color} />
        case icons.serche :
            return <IconSerche width={width} height={height} fill={color} />
        case icons.position :
            return <IconPosition width={width} height={height} fill={color} />
        case icons.notification :
            return <IconNotification width={width} height={height} fill={color} />
        case icons.home :
            return <IconHome width={width} height={height} fill={color} />
        case icons.milk :
            return <IconMilk width={width} height={height} fill={color} />
        case icons.cancel :
            return <IconCancel width={width} height={height} fill={color} />
        case icons.bean :
            return <IconBean width={width} height={height} fill={color} />
        case icons.coffe :
            return <IconCoffe width={width} height={height} fill={color} />
        case icons.moin :
            return <IconMoin width={width} height={height} fill={color} />
        case icons.add :
            return <IconAdd width={width} height={height} fill={color} />
        case icons.favorit :    
            return <IconFavorit width={width} height={height} fill={color} />
        case icons.flechLeft:
            return <IconFlech width={width} height={height} fill={color} />
        case icons.menu : 
            return <IconMenu width={width} height={height} fill={color} />
        case icons.profile : 
            return <IconProfile width={30} height={30} fill={colors.white} />
        case icons.payment:
            return  <IconPayment width={width} height={height} fill={color} />;
        case icons.amazonPay :
            return <IconAmazonPay width={width} height={height}/>
        case icons.googlePay : 
            return <IconGogglePay width={width} height={height}/>
        case icons.applePay :
            return <IconApplePay width={width} height={height} fill={color}/>
        default : 
        const ic = require("@/app/assets/icons/iconProfile.svg");
        return <Image style={styles.image} source={ic}/> 
    }
}



