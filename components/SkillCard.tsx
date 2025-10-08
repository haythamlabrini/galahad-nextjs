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
    <div className="group border-brand-light-border hover:border-brand-purple/30 hover:shadow-subtle dark:bg-brand-charcoal rounded-lg border bg-white p-6 transition-all duration-300 dark:border-white/10">
      {/* Card title with brand typography */}
      <h3 className="border-brand-light-border/30 font-heading text-brand-light-text mb-4 border-b pb-3 text-xl font-bold dark:border-white/10 dark:text-white">
        {title}
      </h3>

      {/* Skills list with brand styling */}
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex flex-col">
            <span className="font-body text-brand-purple dark:text-brand-purple-dark text-sm font-semibold">
              {item.label}:
            </span>
            <span className="font-body text-brand-light-text-secondary dark:text-brand-dark-gray mt-1 leading-relaxed">
              {item.description}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
