import { ScrollView, View } from "react-native";
import SectionTop from "../components/componentsDitaille/sectionTop";
import SectionBas from "../components/componentsDitaille/sectionBas";
import ContextProduitProvider, { useProduitContext } from "@/app/contexts/contextProduit";
import { useGlobalSearchParams, useSearchParams } from "expo-router/build/hooks";
import ContextFavoriteProvider from "@/app/contexts/contextFavorite";

type Props = {
    id : number | null;
    onSelect(name : string, id: number|null) : void;
}

export default function Details({id, onSelect} : Props){
    return <ScrollView showsVerticalScrollIndicator={false} style={{flex : 1}}>
                <SectionTop onSelect={onSelect} id_produit={Number(id)}/>
                <SectionBas id_produit={Number(id) } />
    </ScrollView>
}