'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

interface BreedSearchAutocompleteProps {
  breeds: string[];
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
}

export const BreedSearchAutocomplete: React.FC<BreedSearchAutocompleteProps> = ({
  breeds,
  value,
  onValueChange,
  placeholder = "Search for a breed..."
}) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value.trim() === '') {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const filtered = breeds
      .filter(breed => breed.toLowerCase().includes(value.toLowerCase()))
      .slice(0, 8); // Limit to 8 suggestions

    setSuggestions(filtered);
    setShowSuggestions(filtered.length > 0);
    setSelectedIndex(-1);
  }, [value, breeds]);

  const handleSelect = (breed: string) => {
    onValueChange(breed);
    setShowSuggestions(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : prev));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && suggestions[selectedIndex]) {
          handleSelect(suggestions[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full">
      <Input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => value && setShowSuggestions(suggestions.length > 0)}
        placeholder={placeholder}
        autoComplete="off"
      />
      
      {showSuggestions && suggestions.length > 0 && (
        <div ref={suggestionsRef} className="absolute top-full w-full z-10 mt-1">
            <Card className="shadow-lg max-h-60 overflow-y-auto">
                <CardContent className="p-1">
                    {suggestions.map((breed, index) => (
                        <div
                            key={breed}
                            onClick={() => handleSelect(breed)}
                            onMouseEnter={() => setSelectedIndex(index)}
                            className={`p-2 text-sm text-left hover:bg-secondary cursor-pointer rounded-md ${selectedIndex === index ? 'bg-secondary' : ''}`}
                        >
                            {breed}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
};
