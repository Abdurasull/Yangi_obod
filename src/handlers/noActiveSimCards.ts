import { MyContext } from "../models/MySession";
import { IStreet, Street } from "../models/Street";
import { sendLongMessage } from "../utils/sendLongMessage";

export const noActiveSimCards = async (ctx: MyContext) => {
    const streets: IStreet[] = await Street.find().populate("houseHolders");
    const j = 0;
    let textAll: String = `<b>⚠️ Hurmatli mahalla ahli!</b>  \n\n
Mahallamiz ravnaqi va yoshlarimizning yorqin kelajagi uchun barcha xonadonlardan <b>SIM kartalarni to‘liq taqdim etish</b>ni so‘rab qolamiz.  
❗️ Chala qoldirilgan ma’lumotlar umumiy ishimizni sekinlashtiradi.  
\n\n`;
    for (let i = 0; i < streets.length; i++) {
        const street = streets[i];
        const nameStreet = street.name;
        let simCount = 0;
        let householdCount = 0;
        const lengthHouse = street.houseHolders?.length || 0;
        if (street.houseHolders) {
            let textNoActive = ``;
            for (let j = 0; j < lengthHouse; j++) {
                const household = street.houseHolders[j];
                if (household.simCards?.length != household.maxSimCards) {
                    simCount += household.simCards?.length || 0;
                    householdCount++;
                    textNoActive += `🏠 Xonadon: <b>${household.ownerHouse}</b>\n👨‍👩‍👧 A'zolar: <b>${household.maxSimCards}</b> kishi\n📶 SIM kartalar: <b>${household.simCards?.length}/${household.maxSimCards}</b> ${household.simCards?.length ? '⚠️' : '❗️'} \n\n`
                }
            }
            if (householdCount > 0) {
                textAll += `🏙 Ko'cha boshi: <b>${nameStreet}</b>\n\n` + textNoActive;
                textAll += `❗️ <b>Jami:</b> ${householdCount} ta xonadon SIM kartalarni to‘liq taqdim qilmagan.\n📊 <i>SIM kartalar umumiy soni:</i> ${simCount} ta\n__________________________\n ______________________________ \n\n`;
            }
        }
    }
    await sendLongMessage(ctx, textAll);
    // bu yerda bazadan SIM taqdim qilganlarni chiqarasan
}