/**
 * Represents the structure for an Event object.
 */
export interface Event {
    id: number,
    name: string,
    date: string,
    capacity: number,
    registrationCount: number
}

/**
 * Hardcoded sample data for Events.
 */
const events: Event[] = [
    {id: 1, name: "Tech Conference 2025", date: "2025-03-15T09:00:00.000Z", capacity: 200, registrationCount: 185},
    {id: 2, name: "Startup Pitch Night", date: "2025-02-20T18:00:00.000Z", capacity: 50, registrationCount: 12},
    {id: 3, name: "Web Dev Workshop", date: "2025-02-10T10:00:00.000Z", capacity: 30, registrationCount: 30}
];

/**
 * Gets a list of all the events, as well as a total count.
 * @returns {Object} An object that contains the total count, and an array of all events.
 */
export const getAllEvents = () => {
    return {
        count: events.length,
        events: events
    };
};

/**
 * Gets a specific event by its ID.
 * @param id - The numeric ID of the event to search for.
 * @returns The specific event object, or undefined if not found.
 */
export const getEventWithId = (id: number): Event | undefined => {
    return events.find(event => event.id === id);
};

/**
 * Gets a specific event by its ID, and calculates its popularity score.
 * @param id - The numeric ID of the event to search for.
 * @returns The specific event;s id, name, popularity score & tier.
 */
export const getEventPopularity = (id: number) => {
    //try to find the event
    const event = events.find(event => event.id === id);

    // if it cant find the event, return undefined
    if (!event) return undefined;

    //if capacity is 0, the score is 0. Else, calculate the score.
    const popularityScore = event.capacity === 0
        ? 0
        // registration count / capacity * 100. rounded to one decimal spot, then converted back to number.
        : Number(((event.registrationCount / event.capacity) * 100).toFixed(1))

    //using ternary operator to determine the popularity tiers
    const popularityTier = (popularityScore >= 90)
        ? "Hot"
        : popularityScore >= 70
            ? "Popular"
            : popularityScore >= 50
                ? "Moderate"
                : popularityScore >= 25
                    ? "Building"
                    : "New";

    return {
        id: event.id,
        name: event.name,
        popularityScore,
        popularityTier
    };
};