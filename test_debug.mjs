
// Mock Global DOM
global.document = {
    createElement: (tag) => ({
        style: {},
        classList: { add: () => { }, remove: () => { } },
        querySelector: () => null, // Return null to test null safety? Or mock?
        // Let's mock finding elements usually found
        addEventListener: () => { },
        previousElementSibling: {}
    }),
    getElementById: (id) => {
        // Return a dummy element to avoid null crash on getElementById result definition
        // IF the code crashes on null access, this might hide it if I'm not careful.
        // But if I return an object, I can see if properties are accessed.
        return {
            value: "TEST",
            addEventListener: () => { },
            style: {},
            previousElementSibling: {},
            closest: () => ({ querySelector: () => ({ closest: () => ({ parentNode: { insertBefore: () => { } } }) }) }) // Nested mocks
        };
    },
    querySelectorAll: () => ([])
};

// Mock Container
const container = {
    innerHTML: "",
    querySelector: (sel) => {
        return {
            appendChild: () => { },
            querySelector: () => ({
                value: "TEST",
                addEventListener: () => { },
                style: {},
                previousElementSibling: {},
                closest: () => ({ parentNode: { insertBefore: () => { } }, querySelector: () => ({}) })
            }),
            closest: () => ({ parentNode: { insertBefore: () => { } } }),
            style: {}
        }
    }
};

import renderModule from './modules/modern.js';

console.log("Starting render...");
try {
    renderModule(container);
    console.log("Render finished successfully.");
} catch (e) {
    console.error("CAUGHT ERROR:");
    console.error(e);
}
