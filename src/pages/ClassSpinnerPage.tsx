import React from 'react'
import NamePickerPage, { NamePickerContent } from './NamePickerPage'

// The name picker tool with its own saved list and copy written for teachers
const content: NamePickerContent = {
    path: '/class-spinner',
    seoTitle: 'Class Spinner: Random Student Picker Wheel for Teachers',
    description: 'Free class spinner for teachers. Paste your class list, spin to pick a student and take them off the wheel until everyone has had a turn.',
    keywords: 'class spinner, classroom spinner, random student picker, student picker wheel, spinner for teachers',
    h1: 'Class Spinner',
    intro: 'Paste your class list once, then spin to call on a student. Everyone gets a turn before anyone goes again.',
    storageKey: 'swh_class_names',
    schemaName: 'Class Spinner - SpinWheelHub',
    sections: [
        {
            heading: 'Set up your class in a minute',
            paragraphs: [
                'Type or paste one student per line, or press Import to load a .txt or .csv file from your school system. The list stays saved in this browser, so tomorrow it is already there.',
                'Use first names or initials if the wheel will be on a shared screen. Press Fullscreen under the wheel to show it on a projector or smartboard.'
            ]
        },
        {
            heading: 'Ways teachers use a class spinner',
            paragraphs: [
                'Cold calling feels kinder when the wheel chooses. Use it to pick who reads next, who shares an answer, who lines up first or who helps hand out supplies.',
                'With "Remove names after they are picked" on, quiet students get the same number of turns as keen ones. The "Picked so far" list shows who has already had a go.'
            ]
        },
        {
            heading: 'When you need more than one student',
            paragraphs: [
                'For group work, the [random team generator](/team-generator) splits the whole class in one step. For a warm up, pair this with the [random question wheel](/wheel/random-question).'
            ]
        }
    ],
    faqs: [
        { q: 'Do students need an account?', a: 'No. Nobody signs up, including you. Open the page and paste your list.' },
        { q: 'Is my class list uploaded anywhere?', a: 'No. It is only remembered in this browser. Press Clear to remove it, which is a good idea on a shared computer.' },
        { q: 'Can I keep lists for different classes?', a: 'One list is saved at a time. Press Save to download it as a file, then import the class you need.' },
        { q: 'Can a student be picked twice?', a: 'Not while "Remove names after they are picked" is on. Press "Put everyone back" to start a new round.' }
    ]
}

const ClassSpinnerPage: React.FC = () => <NamePickerPage content={content} />

export default ClassSpinnerPage
