import { Card } from '@components';
export const CardGrid = ({ cards }) => (
  <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(250px,1fr))] px-4">
    {cards.map((card, index) => {
      const { header, body, footer } = card;
      return <Card key={index} header={header} body={body} footer={footer} />;
    })}
  </div>
);
