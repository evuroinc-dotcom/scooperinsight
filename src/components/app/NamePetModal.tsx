
'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PawPrint } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface NamePetModalProps {
  breed: string;
  isOpen: boolean;
  isLoading: boolean;
  onClose: () => void;
  onSubmit: (name: string, age?: number) => Promise<void>;
}

export function NamePetModal({ breed, isOpen, isLoading, onClose, onSubmit }: NamePetModalProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | undefined>(undefined);
  const [step, setStep] = useState<'name' | 'age'>('name');
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      // Reset state when modal opens
      setName('');
      setAge(undefined);
      setStep('name');
    }
  }, [isOpen]);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setStep('age');
    }
  };

  const handleAgeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(name.trim(), age);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        {step === 'name' && (
          <form onSubmit={handleNameSubmit}>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PawPrint className="text-primary" />
                Name Your {breed}
              </DialogTitle>
              <DialogDescription>
                This helps us personalize hydration, nutrition, and fatigue insights.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <Input
                id="name"
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your dog's name..."
              />
              <Badge variant="secondary">{breed}</Badge>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={onClose} type="button">Cancel</Button>
              <Button type="submit" disabled={!name.trim()}>Next</Button>
            </DialogFooter>
          </form>
        )}
        {step === 'age' && (
           <form onSubmit={handleAgeSubmit}>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <PawPrint className="text-primary" />
                How old is {name}?
              </DialogTitle>
              <DialogDescription>
                Age helps us provide more accurate, breed-specific insights. (Optional)
              </DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-4">
               <Input
                id="age"
                type="number"
                autoFocus
                min="0"
                max="30"
                value={age === undefined ? '' : age}
                onChange={(e) => setAge(e.target.value ? parseInt(e.target.value, 10) : undefined)}
                placeholder="Enter age in years"
              />
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary">{name}</Badge>
                <Badge variant="secondary">{breed}</Badge>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setStep('name')} type="button">Back</Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Save Pet'}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
