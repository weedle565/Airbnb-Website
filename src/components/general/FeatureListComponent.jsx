export default function FeatureListComponent({ items }) {
    return (
        <ul className="w-full divide-y divide-[#2b2623]/20 border-b border-[#2b2623]/20 text-[#2b2623]">
            {items.map((item) => (
                <li key={item} className='text-sm pt-[3vh] sm:text-base italic text-[#4a3f35] max-w-md'>
                    {item}
                </li>
            ))}
        </ul>
    );
}