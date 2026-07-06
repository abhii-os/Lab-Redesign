import { createContext, useContext, useState } from "react";
import { defaultSiteData } from "../data/siteData";

const SiteDataContext = createContext();

export function SiteDataProvider({ children }) {
    const [siteData, setSiteData] = useState(defaultSiteData);

    return (
        <SiteDataContext.Provider
            value={{
                siteData,
                setSiteData,
            }}
        >
            {children}
        </SiteDataContext.Provider>
    );
}

export function useSiteData() {
    return useContext(SiteDataContext);
}