import React, { useEffect, useMemo, useState } from "react";
import { getLanguages } from "../api";
import { Autocomplete, AutocompleteItem } from "@nextui-org/react";

const LanguageSelector = ({
  language = { id: 93, language: "javascript", version: "18.15.0" },
  onLanguageChange,
}) => {
  const [languages, setLanguages] = useState([]);

  useEffect(() => {
    const getLanguagesHandler = async () => {
      try {
        const data = await getLanguages();
        setLanguages(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to load languages:", error);
      }
    };
    getLanguagesHandler();
  }, []);

  const selectedKey = useMemo(() => {
    if (language?.id) {
      return String(language.id);
    }
    const matched = languages.find(
      (lang) =>
        lang.language === language?.language &&
        (!language?.version || lang.version === language.version)
    );
    return matched ? String(matched.id) : null;
  }, [language, languages]);

  const onSelectionChange = (id) => {
    if (!id) return;
    const selected = languages.find((lang) => String(lang.id) === String(id));
    if (selected) {
      onLanguageChange(selected);
    }
  };

  return (
    <Autocomplete
      size="sm"
      label="Language"
      placeholder="Search a language"
      defaultItems={languages}
      allowsCustomValue={false}
      selectedKey={selectedKey}
      className="max-w-xs"
      onSelectionChange={onSelectionChange}
    >
      {(lang) => (
        <AutocompleteItem
          key={String(lang.id)}
          textValue={lang.name || `${lang.language} - ${lang.version}`}
        >
          {lang.name || `${lang.language} - ${lang.version}`}
        </AutocompleteItem>
      )}
    </Autocomplete>
  );
};

export default LanguageSelector;
