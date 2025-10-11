import { readFileSync } from 'fs';

const exchangeRate = 1;

export default function main(itinerary, startDate){
    const fileContents = readFileSync('availablePasses.json');
    const availablePasses = fileContents.length > 0 ? new Map(Object.entries(JSON.parse(fileContents))) : new Map();
    const passesAvailableForLocation = new Map(availablePasses);
    const passCombos = generateCombos(itinerary, availablePasses);

}

function generateCombos(itinerary, availablePasses, currDay, currCombo){
    //exit condition
    if(currDay > itinerary.length){
        currCombo.costInUSD = currCombo.costInJPY * exchangeRate;
        return currCombo;
    }
    else{
        let newPassNeeded = true;
        const yesterdaysPasses = currDay <= 0 ? [] : currCombo[currDay - 1];
        let todaysPasses = [];

        activePasses.forEach((activePass) => {
            if(activePass.daysLeft - 1 > 0){
                todaysPasses.push({key: activePass.key, daysLeft: activePass.daysLeft - 1});

                if (newPassNeeded){
                    let locationsForDay = itinerary[currDay].locations;

                    for(let i = 0; ++i; i < locationsForDay.length){
                        if(!availablePasses.get(activePass.key).includes(locationsForDay[i])){
                            newPassNeeded = true;
                            break;
                        }

                        newPassNeeded = false;
                    }
                }
        }})

        if(newPassNeeded){

        }
    }
}