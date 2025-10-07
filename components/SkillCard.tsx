interface SkillItem {
  label: string;
  description: string;
}

interface SkillCardProps {
  title: string;
  items: SkillItem[];
}

export default function SkillCard({ title, items }: SkillCardProps) {
  return (
    <div className="border-brand-gray group rounded-lg border bg-brand-white p-6 transition-all duration-300 hover:border-brand-purple/30 hover:shadow-subtle">
      {/* Card title with brand typography */}
      <h3 className="border-brand-gray/30 mb-4 border-b pb-3 font-heading text-xl font-bold text-brand-black">
        {title}
      </h3>

      {/* Skills list with brand styling */}
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex flex-col">
            <span className="font-body text-sm font-semibold text-brand-purple">
              {item.label}:
            </span>
            <span className="mt-1 font-body leading-relaxed text-brand-charcoal">
              {item.description}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
