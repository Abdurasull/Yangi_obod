import { MyContext } from "../models/MySession";
import { IStreet, Street } from "../models/Street";
import { sendLongMessage } from "../utils/sendLongMessage";

export const activSimCardsHandler = async (ctx: MyContext) => {
    const streets: IStreet[] = await Street.find().populate("houseHolders");
    const j = 0;
    let textAll: String = `<b>🌟 Hurmatli mahalla ahli! 🌟</b>  

Mahallamiz ravnaqi va farovonligi uchun <b b > SIM kartalarni o‘z vaqtida taqdim qilgan xonadonlarga </b> chuqur minnatdorchilik bildiramiz.
    Sizning <i> mas’uliyatingiz va faol ishtirokingiz </i> bizning umumiy taraqqiyotimizga katta hissa qo‘shmoqda. 🙏✨ \n\n`;
    for(let i = 0; i < streets.length; i++) {
        const street = streets[i];
        const nameStreet = street.name;
        let simCount = 0;
        let householdCount = 0;
        textAll += `\n🏙 Ko'cha boshi:<b> ${nameStreet}</b>\n\n`;
        const lengthHouse = street.houseHolders?.length || 0;
        if (street.houseHolders) {
            for (let j = 0; j < lengthHouse; j++) {
                const household = street.houseHolders[j];
                if( household.simCards?.length === household.maxSimCards) {
                    simCount += household.simCards?.length || 0;
                    householdCount++;
                    textAll += `🏠 Xonadon: <b>${household.ownerHouse}</b>\n👨‍👩‍👧 A'zolar: <b>${household.maxSimCards}</b> kishi\n📶 SIM kartalar: <b>${household.maxSimCards}/${household.maxSimCards}</b> ✅\n\n`
                }
            }
            textAll += `✅ <b>Jami:</b> ${householdCount} ta xonadon SIM kartani to‘liq taqdim qilgan.\n📊 <b>SIM kartalar umumiy soni:</b> ${simCount} ta\n__________________________\n ______________________________ \n\n`;
        }
    }
    await sendLongMessage(ctx, textAll);
}