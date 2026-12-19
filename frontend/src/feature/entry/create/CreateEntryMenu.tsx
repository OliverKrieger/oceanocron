import { useRef, useState } from 'react'
import { FiChevronDown, FiPlus } from 'react-icons/fi'
import { entryPresentation, type CreatableEntryType } from '../../../types/entry'
import { entryTypes, type EntryType } from '../../../types/entryType'

function canCreate(type: EntryType): type is CreatableEntryType {
    return type === 'note' || type === 'character'
}

export function CreateEntryMenu({ onCreate }: { onCreate: (type: CreatableEntryType) => void }) {
    const [open, setOpen] = useState(false)
    const trigger = useRef<HTMLButtonElement>(null)

    function closeMenu() {
        trigger.current?.focus()
        setOpen(false)
    }

    return (
        <div
            className="relative shrink-0"
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
            }}
            onKeyDown={(event) => {
                if (open && event.key === 'Escape') closeMenu()
            }}
        >
            <button
                ref={trigger}
                type="button"
                className="button-fill h-10 gap-1 px-2.5 sm:gap-2 sm:px-[15px]"
                aria-expanded={open}
                aria-controls={open ? 'create-entry-options' : undefined}
                onClick={() => setOpen(!open)}
            >
                <FiPlus aria-hidden="true" /> Create <FiChevronDown aria-hidden="true" className="hidden sm:block" />
            </button>
            {open && (
                <ul id="create-entry-options" aria-label="Entry types" className="absolute top-full left-0 sm:right-0 sm:left-auto z-20 mt-2 w-44 rounded-panel border border-border bg-background p-1 shadow-lg">
                    {entryTypes.map((type) => {
                        const { label, icon: Icon } = entryPresentation[type]
                        return (
                            <li key={type}>
                                <button
                                    type="button"
                                    className="button-ghost w-full justify-start px-3 py-2"
                                    disabled={!canCreate(type)}
                                    onClick={() => {
                                        if (!canCreate(type)) return
                                        closeMenu()
                                        onCreate(type)
                                    }}
                                >
                                    <Icon aria-hidden="true" /> {label}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}
        </div>
    )
}
